import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { X, Plus, Minus, Trash2 } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { calcCartTotals, formatPrice } from '../utils/helpers';
import ProductImage from './ProductImage';

export default function CartDrawer() {
  const { items, isDrawerOpen, closeDrawer, updateQuantity, removeItem, couponCode } = useCartStore();
  const totals = calcCartTotals(items, couponCode);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-[60]"
            onClick={closeDrawer}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md z-[70] glass border-l border-cyan/20 flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b border-cyan/10">
              <h2 className="font-orbitron text-xl text-cyan">Your Cart</h2>
              <button onClick={closeDrawer} className="p-2 hover:bg-cyan/10 rounded-lg">
                <X size={20} className="text-gray-400" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {items.length === 0 ? (
                <p className="text-gray-400 text-center py-12">Your cart is empty</p>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-3 glass-card p-3">
                    <ProductImage
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-contain rounded"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-white truncate">{item.name}</h4>
                      <p className="text-cyan text-sm">{formatPrice(item.price)}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 rounded border border-cyan/30 hover:bg-cyan/10"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 rounded border border-cyan/30 hover:bg-cyan/10"
                          disabled={item.quantity >= item.stock}
                        >
                          <Plus size={14} />
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="ml-auto p-1 text-red-400 hover:bg-red-400/10 rounded"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-4 border-t border-cyan/10 space-y-2">
                <div className="flex justify-between text-sm text-gray-400">
                  <span>Subtotal</span>
                  <span>{formatPrice(totals.subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-400">
                  <span>GST (18%)</span>
                  <span>{formatPrice(totals.gst)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-400">
                  <span>Delivery</span>
                  <span>{totals.delivery === 0 ? 'FREE' : formatPrice(totals.delivery)}</span>
                </div>
                <div className="flex justify-between font-orbitron text-cyan text-lg pt-2 border-t border-cyan/10">
                  <span>Total</span>
                  <span>{formatPrice(totals.total)}</span>
                </div>
                <Link
                  href="/checkout"
                  onClick={closeDrawer}
                  className="block w-full btn-neon text-center mt-4"
                >
                  Proceed to Checkout
                </Link>
                <Link
                  href="/cart"
                  onClick={closeDrawer}
                  className="block w-full btn-ghost text-center text-sm py-2"
                >
                  View Full Cart
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
