'use client';

import { useState, useCallback } from 'react';
import styled from '@emotion/styled';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';
import { COLORS } from '@/lib/utils';

const PayButton = styled(motion.button)`
  width: 100%;
  padding: 1rem 2rem;
  border-radius: 10px;
  background: ${COLORS.primary};
  color: #fff;
  font-weight: 700;
  font-size: 1rem;
  border: none;
  cursor: pointer;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  &:hover:not(:disabled) {
    box-shadow: 0 0 24px rgba(14, 165, 233, 0.4);
  }
`;

interface RazorpayButtonProps {
  amount: number;
  addressId: string;
  disabled?: boolean;
}

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, cb: () => void) => void;
    };
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (document.getElementById('razorpay-script')) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.id = 'razorpay-script';
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function RazorpayButton({
  amount,
  addressId,
  disabled,
}: RazorpayButtonProps) {
  const [loading, setLoading] = useState(false);
  const clearCart = useCartStore((s) => s.clearCart);
  const items = useCartStore((s) => s.items);
  const router = useRouter();

  const handlePayment = useCallback(async () => {
    if (items.length === 0) return;
    setLoading(true);

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        alert('Failed to load payment gateway. Please try again.');
        return;
      }

      const res = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((i) => ({
            id: i.id,
            name: i.name,
            price: i.price,
            quantity: i.quantity,
            image: i.image,
          })),
          addressId,
          amount,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to create order');
      }

      const { orderId, dbOrderId, keyId, prefill } = await res.json();

      const options = {
        key: keyId,
        amount: Math.round(amount * 100),
        currency: 'INR',
        name: 'Aquamedi',
        description: 'Medical Equipment Purchase',
        order_id: orderId,
        prefill,
        theme: { color: '#0ea5e9' },
        handler: async (response: {
          razorpay_payment_id: string;
          razorpay_order_id: string;
          razorpay_signature: string;
        }) => {
          const verifyRes = await fetch('/api/verify-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              ...response,
              dbOrderId,
            }),
          });

          if (verifyRes.ok) {
            clearCart();
            router.push(`/account/orders?success=${dbOrderId}`);
          } else {
            alert('Payment verification failed. Please contact support.');
          }
        },
        modal: {
          ondismiss: () => setLoading(false),
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', () => {
        alert('Payment failed. Please try again.');
        setLoading(false);
      });
      rzp.open();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Payment error');
    } finally {
      setLoading(false);
    }
  }, [amount, addressId, items, clearCart, router]);

  return (
    <PayButton
      whileTap={{ scale: 0.97 }}
      onClick={handlePayment}
      disabled={disabled || loading || items.length === 0}
    >
      {loading ? 'Processing...' : `Pay ₹${amount.toLocaleString('en-IN')}`}
    </PayButton>
  );
}
