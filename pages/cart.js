import { useState } from 'react';
import Link from 'next/link';
import { Plus, Minus, Trash2, Tag } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import ProductImage from '../components/ProductImage';
import { useCartStore } from '../store/cartStore';
import { calcCartTotals, formatPrice } from '../utils/helpers';
import { COUPONS, PRODUCTS } from '../lib/products';
import toast from 'react-hot-toast';

export default function CartPage() {
  const { items, updateQuantity, removeItem, couponCode, setCoupon, clearCoupon } = useCartStore();
  const [couponInput, setCouponInput] = useState('');
  const totals = calcCartTotals(items, couponCode);
  const suggested = PRODUCTS.filter((p) => !items.find((i) => i.id === p.id)).slice(0, 4);

  const applyCoupon = () => {
    const code = couponInput.toUpperCase().trim();
    if (COUPONS[code]) {
      setCoupon(code);
      toast.success(`Coupon ${code} applied!`);
    } else {
      toast.error('Invalid coupon code');
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-navy">
        <Navbar />
        <main className="pt-32 pb-16 text-center px-4">
          <h1 className="font-orbitron text-3xl text-white">Your Cart is Empty</h1>
          <Link href="/shop" className="btn-neon inline-block mt-6">Continue Shopping</Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy">
      <Navbar />
      <main className="pt-24 pb-16 max-w-7xl mx-auto px-4">
        <h1 className="font-orbitron text-3xl text-white mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="glass-card p-4 flex gap-4">
                <ProductImage src={item.image} alt={item.name} className="w-24 h-24 object-contain rounded" />
                <div className="flex-1">
                  <h3 className="font-semibold text-white">{item.name}</h3>
                  <p className="text-cyan">{formatPrice(item.price)}</p>
                  <div className="flex items-center gap-3 mt-3">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 border border-cyan/30 rounded hover:bg-cyan/10"><Minus size={14} /></button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} disabled={item.quantity >= item.stock} className="p-1 border border-cyan/30 rounded hover:bg-cyan/10 disabled:opacity-40"><Plus size={14} /></button>
                    <button onClick={() => removeItem(item.id)} className="ml-auto text-red-400 hover:bg-red-400/10 p-1 rounded"><Trash2 size={16} /></button>
                  </div>
                </div>
                <p className="font-orbitron text-cyan">{formatPrice(item.price * item.quantity)}</p>
              </div>
            ))}
          </div>

          <div className="glass-card p-6 h-fit sticky top-24">
            <h2 className="font-orbitron text-cyan mb-4">Order Summary</h2>

            {/* Coupons */}
            <div className="mb-4">
              <p className="text-gray-400 text-sm mb-2 flex items-center gap-1"><Tag size={14} /> Coupon Codes</p>
              <div className="flex gap-2">
                <input
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Enter code"
                  className="input-glass flex-1 text-sm py-2"
                />
                <button onClick={applyCoupon} className="btn-neon text-sm py-2 px-4">Apply</button>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {Object.values(COUPONS).map((c) => (
                  <button
                    key={c.code}
                    onClick={() => { setCouponInput(c.code); setCoupon(c.code); toast.success(`Applied ${c.code}`); }}
                    className="text-xs px-2 py-1 border border-cyan/30 rounded text-cyan hover:bg-cyan/10"
                  >
                    {c.code} ({c.label})
                  </button>
                ))}
              </div>
              {couponCode && (
                <p className="text-green-400 text-sm mt-2">
                  {couponCode} applied — <button onClick={clearCoupon} className="underline">Remove</button>
                </p>
              )}
            </div>

            <div className="space-y-2 text-sm border-t border-cyan/10 pt-4">
              <div className="flex justify-between text-gray-400"><span>Subtotal</span><span>{formatPrice(totals.subtotal)}</span></div>
              {totals.couponDiscount > 0 && (
                <div className="flex justify-between text-green-400"><span>Coupon Discount</span><span>-{formatPrice(totals.couponDiscount)}</span></div>
              )}
              <div className="flex justify-between text-gray-400"><span>GST (18%)</span><span>{formatPrice(totals.gst)}</span></div>
              <div className="flex justify-between text-gray-400">
                <span>Delivery</span>
                <span>{totals.delivery === 0 ? 'FREE' : formatPrice(totals.delivery)}</span>
              </div>
              <div className="flex justify-between font-orbitron text-cyan text-xl pt-2 border-t border-cyan/10">
                <span>TOTAL</span><span>{formatPrice(totals.total)}</span>
              </div>
            </div>

            {totals.savings > 0 && (
              <p className="text-green-400 text-sm mt-3">🎉 You save {formatPrice(totals.savings + totals.couponDiscount)}!</p>
            )}

            <Link href="/checkout" className="block w-full btn-neon text-center mt-6">
              Proceed to Checkout
            </Link>
          </div>
        </div>

        {/* Suggested */}
        <section className="mt-16">
          <h2 className="font-orbitron text-2xl text-white mb-6">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {suggested.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
