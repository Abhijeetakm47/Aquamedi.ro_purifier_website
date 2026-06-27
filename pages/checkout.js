import { useState } from 'react';
import { useRouter } from 'next/router';
import Script from 'next/script';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductImage from '../components/ProductImage';
import { useCartStore } from '../store/cartStore';
import { calcCartTotals, formatPrice, validateMobile, validatePincode, generateOrderId } from '../utils/helpers';
import { INDIAN_STATES } from '../lib/products';
import { saveOrder } from '../lib/orders';
import { keyId } from '../config/razorpay';
import toast from 'react-hot-toast';

export default function Checkout() {
  const router = useRouter();
  const { items, couponCode, clearCart } = useCartStore();
  const totals = calcCartTotals(items, couponCode);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [paymentError, setPaymentError] = useState('');

  const [form, setForm] = useState({
    fullName: '', mobile: '', email: '', pincode: '',
    address1: '', address2: '', city: '', state: 'Bihar', landmark: '',
  });
  const [errors, setErrors] = useState({});

  if (items.length === 0 && step < 3) {
    return (
      <div className="min-h-screen bg-navy flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400">Cart is empty</p>
          <button onClick={() => router.push('/shop')} className="btn-neon mt-4">Shop Now</button>
        </div>
      </div>
    );
  }

  const validateForm = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Required';
    if (!validateMobile(form.mobile)) e.mobile = 'Enter valid 10-digit mobile';
    if (!validatePincode(form.pincode)) e.pincode = 'Enter valid 6-digit pincode';
    if (!form.address1.trim()) e.address1 = 'Required';
    if (!form.city.trim()) e.city = 'Required';
    if (!form.state) e.state = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const buildOrderPayload = (paymentMethod, extra = {}) => ({
    order_id: generateOrderId(),
    customer_name: form.fullName,
    mobile: form.mobile,
    email: form.email || null,
    address: form.address1 + (form.address2 ? `, ${form.address2}` : ''),
    address_line2: form.address2,
    city: form.city,
    state: form.state,
    pincode: form.pincode,
    landmark: form.landmark,
    items: items.map((i) => ({ id: i.id, name: i.name, quantity: i.quantity, price: i.price })),
    subtotal: totals.subtotal,
    gst: totals.gst,
    delivery_charge: totals.delivery,
    coupon_code: couponCode,
    coupon_discount: totals.couponDiscount,
    total: totals.total,
    payment_method: paymentMethod,
    payment_status: paymentMethod === 'Online' ? 'paid' : 'pending',
    order_status: 'Placed',
    ...extra,
  });

  const handleCOD = async () => {
    setLoading(true);
    try {
      const order = await saveOrder(buildOrderPayload('COD'));
      clearCart();
      router.push(`/order-confirmed?id=${order.order_id}&method=COD`);
    } catch {
      toast.error('Failed to place order');
    }
    setLoading(false);
  };

  const handleRazorpay = async () => {
    setLoading(true);
    setPaymentError('');
    try {
      const res = await fetch('/api/create-razorpay-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: totals.total }),
      });
      const data = await res.json();

      if (!data.success) {
        setPaymentError(data.message || 'Payment setup failed');
        setLoading(false);
        return;
      }

      if (data.demo) {
        const order = await saveOrder(buildOrderPayload('Online', {
          razorpay_order_id: data.orderId,
          razorpay_payment_id: `demo_${Date.now()}`,
        }));
        clearCart();
        router.push(`/order-confirmed?id=${order.order_id}&method=Online`);
        setLoading(false);
        toast.success('Demo mode: order placed (add Razorpay keys for live payments)');
        return;
      }

      const options = {
        key: keyId.includes('YOUR_') ? data.key : keyId,
        amount: data.amount,
        currency: 'INR',
        name: 'Aquamedi',
        description: 'RO Water Purifier Order',
        order_id: data.orderId,
        handler: async (response) => {
          const order = await saveOrder(buildOrderPayload('Online', {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
          }));
          clearCart();
          router.push(`/order-confirmed?id=${order.order_id}&method=Online`);
        },
        prefill: { name: form.fullName, contact: form.mobile, email: form.email },
        theme: { color: '#00D4FF' },
        modal: {
          ondismiss: () => {
            setLoading(false);
            setPaymentError('Payment cancelled. You can retry or choose COD.');
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', () => {
        setPaymentError('Payment failed. Please retry.');
        setLoading(false);
      });
      rzp.open();
    } catch {
      setPaymentError('Could not initiate payment. Try COD or retry.');
    }
    setLoading(false);
  };

  const OrderSummary = () => (
    <div className="glass-card p-6 sticky top-24">
      <h3 className="font-orbitron text-cyan mb-4">Order Summary</h3>
      <div className="space-y-3 max-h-60 overflow-y-auto">
        {items.map((item) => (
          <div key={item.id} className="flex gap-3 text-sm">
            <ProductImage src={item.image} alt={item.name} className="w-12 h-12 object-contain" />
            <div className="flex-1">
              <p className="text-white">{item.name}</p>
              <p className="text-gray-400">Qty: {item.quantity}</p>
            </div>
            <p className="text-cyan">{formatPrice(item.price * item.quantity)}</p>
          </div>
        ))}
      </div>
      <div className="border-t border-cyan/10 mt-4 pt-4 space-y-1 text-sm">
        <div className="flex justify-between text-gray-400"><span>Subtotal</span><span>{formatPrice(totals.subtotal)}</span></div>
        {totals.couponDiscount > 0 && <div className="flex justify-between text-green-400"><span>Discount</span><span>-{formatPrice(totals.couponDiscount)}</span></div>}
        <div className="flex justify-between text-gray-400"><span>GST</span><span>{formatPrice(totals.gst)}</span></div>
        <div className="flex justify-between text-gray-400"><span>Delivery</span><span>{totals.delivery === 0 ? 'FREE' : formatPrice(totals.delivery)}</span></div>
        <div className="flex justify-between font-orbitron text-cyan text-lg pt-2"><span>Total</span><span>{formatPrice(totals.total)}</span></div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-navy">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <Navbar />
      <main className="pt-24 pb-16 max-w-7xl mx-auto px-4">
        <h1 className="font-orbitron text-3xl text-white mb-6">Checkout</h1>

        {/* Steps */}
        <div className="flex items-center gap-4 mb-8">
          {['Delivery Info', 'Payment', 'Confirmed'].map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-orbitron ${step > i ? 'bg-cyan text-navy' : step === i + 1 ? 'bg-cyan/30 text-cyan border border-cyan' : 'bg-gray-700 text-gray-400'}`}>
                {i + 1}
              </div>
              <span className={`text-sm hidden sm:block ${step === i + 1 ? 'text-cyan' : 'text-gray-500'}`}>{s}</span>
              {i < 2 && <div className="w-8 h-px bg-cyan/30 hidden sm:block" />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {step === 1 && (
              <div className="glass-card p-6 space-y-4">
                <h2 className="font-orbitron text-xl text-white">Delivery Details</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-gray-400 text-sm">Full Name *</label>
                    <input className="input-glass mt-1" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
                    {errors.fullName && <p className="text-red-400 text-xs">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Mobile *</label>
                    <input className="input-glass mt-1" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} maxLength={10} />
                    {errors.mobile && <p className="text-red-400 text-xs">{errors.mobile}</p>}
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Email</label>
                    <input type="email" className="input-glass mt-1" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Pincode *</label>
                    <input className="input-glass mt-1" value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} maxLength={6} />
                    {errors.pincode && <p className="text-red-400 text-xs">{errors.pincode}</p>}
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-gray-400 text-sm">Address Line 1 *</label>
                    <input className="input-glass mt-1" value={form.address1} onChange={(e) => setForm({ ...form, address1: e.target.value })} />
                    {errors.address1 && <p className="text-red-400 text-xs">{errors.address1}</p>}
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-gray-400 text-sm">Address Line 2</label>
                    <input className="input-glass mt-1" value={form.address2} onChange={(e) => setForm({ ...form, address2: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">City *</label>
                    <input className="input-glass mt-1" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
                    {errors.city && <p className="text-red-400 text-xs">{errors.city}</p>}
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">State *</label>
                    <select className="input-glass mt-1" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })}>
                      {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-gray-400 text-sm">Landmark</label>
                    <input className="input-glass mt-1" value={form.landmark} onChange={(e) => setForm({ ...form, landmark: e.target.value })} />
                  </div>
                </div>
                <button
                  onClick={() => { if (validateForm()) setStep(2); }}
                  className="btn-neon w-full md:w-auto"
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div className="glass-card p-6">
                  <h2 className="font-orbitron text-xl text-white mb-4">Cash on Delivery</h2>
                  <p className="text-gray-400 mb-4">Pay {formatPrice(totals.total)} when your order is delivered.</p>
                  <button onClick={handleCOD} disabled={loading} className="btn-neon w-full disabled:opacity-50">
                    {loading ? 'Placing Order...' : `Confirm COD — ${formatPrice(totals.total)}`}
                  </button>
                </div>

                <div className="glass-card p-6">
                  <h2 className="font-orbitron text-xl text-white mb-4">Pay Online (Razorpay)</h2>
                  <p className="text-gray-400 mb-4">Secure UPI, Cards, Net Banking</p>
                  {paymentError && (
                    <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded mb-4 text-sm">
                      {paymentError}
                      <button onClick={handleRazorpay} className="block mt-2 underline">Retry Payment</button>
                    </div>
                  )}
                  <button onClick={handleRazorpay} disabled={loading} className="btn-ghost w-full border-cyan disabled:opacity-50">
                    {loading ? 'Processing...' : `Pay Online — ${formatPrice(totals.total)}`}
                  </button>
                </div>

                <button onClick={() => setStep(1)} className="text-gray-400 hover:text-cyan text-sm">← Back to delivery</button>
              </div>
            )}
          </div>

          <div className="hidden lg:block">
            <OrderSummary />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
