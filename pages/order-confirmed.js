import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Phone } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { formatPrice, getEstimatedDeliveryDate } from '../utils/helpers';
import { getLastOrder } from '../lib/orders';
import { BRAND } from '../lib/products';

const TIMELINE = ['Placed', 'Processing', 'Shipped', 'Delivered'];

export default function OrderConfirmed() {
  const router = useRouter();
  const { id, method } = router.query;
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const last = getLastOrder();
    if (last && (last.order_id === id || !id)) {
      setOrder(last);
    }
  }, [id]);

  const orderId = order?.order_id || id || 'AQ-000000';
  const paymentMethod = method || order?.payment_method || 'COD';
  const customerName = order?.customer_name || 'Customer';
  const total = order?.total || 0;

  return (
    <div className="min-h-screen bg-navy">
      <Navbar />
      <main className="pt-32 pb-16 max-w-2xl mx-auto px-4 text-center">
        {/* Animated checkmark */}
        <div className="relative w-24 h-24 mx-auto mb-8">
          <div className="absolute inset-0 rounded-full border-2 border-green-400 animate-ping opacity-30" />
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="checkmark-scale w-24 h-24 rounded-full bg-green-500/20 border-2 border-green-400 flex items-center justify-center relative z-10"
          >
            <Check size={48} className="text-green-400" strokeWidth={3} />
          </motion.div>
        </div>

        <h1 className="font-orbitron text-3xl text-white">Order Confirmed!</h1>
        <p className="text-gray-400 mt-2">Thank you, {customerName}</p>

        <p className="font-orbitron text-2xl text-cyan mt-6">{orderId}</p>
        <p className="text-gray-400 text-sm">Order ID</p>

        <div className="glass-card p-6 mt-8 text-left space-y-3">
          <div className="flex justify-between"><span className="text-gray-400">Total Paid</span><span className="text-cyan font-orbitron">{formatPrice(total)}</span></div>
          <div className="flex justify-between"><span className="text-gray-400">Payment</span><span className="text-white">{paymentMethod}</span></div>
          <div className="flex justify-between"><span className="text-gray-400">Delivery Estimate</span><span className="text-white">{getEstimatedDeliveryDate(7)}</span></div>
        </div>

        <div className="glass-card p-4 mt-4 bg-cyan/5 border-cyan/20">
          <p className="text-cyan text-sm">📦 Estimated delivery by</p>
          <p className="font-orbitron text-white mt-1">{getEstimatedDeliveryDate(7)}</p>
        </div>

        {/* Timeline */}
        <div className="mt-8 flex justify-between items-center relative">
          <div className="absolute top-4 left-0 right-0 h-0.5 bg-cyan/20" />
          {TIMELINE.map((step, i) => (
            <div key={step} className="relative z-10 flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? 'bg-cyan text-navy' : 'bg-navy border border-cyan/30 text-gray-500'}`}>
                {i === 0 ? '✓' : i + 1}
              </div>
              <span className={`text-xs mt-2 ${i === 0 ? 'text-cyan' : 'text-gray-500'}`}>{step}</span>
            </div>
          ))}
        </div>

        {paymentMethod === 'COD' && (
          <div className="glass-card p-4 mt-6 text-left border-yellow-500/30 bg-yellow-500/5">
            <p className="text-yellow-400 font-semibold text-sm">COD Instructions</p>
            <p className="text-gray-400 text-sm mt-2">Please keep exact change ready. Our delivery partner will call before arrival.</p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center">
          <Link href="/shop" className="btn-neon">Continue Shopping</Link>
          <a href={`tel:${BRAND.phone[0].replace(/\s/g, '')}`} className="btn-ghost flex items-center justify-center gap-2">
            <Phone size={16} /> Track Order: {BRAND.phone[0]}
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
