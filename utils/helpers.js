import { COUPONS } from '../lib/products';

export function formatPrice(amount) {
  if (amount == null || isNaN(amount)) return '₹0';
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

export function generateOrderId() {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `AQ-${num}`;
}

export function getStockInfo(stock) {
  if (stock <= 0) return { label: 'Out of Stock', color: 'red', level: 'out' };
  if (stock <= 3) return { label: `${stock} left!`, color: 'yellow', level: 'low' };
  return { label: 'In Stock', color: 'green', level: 'in' };
}

export function getDeliveryCharge(subtotal) {
  return subtotal >= 999 ? 0 : 99;
}

export function calcCartTotals(items, couponCode = null) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  let couponDiscount = 0;
  if (couponCode && COUPONS[couponCode]) {
    couponDiscount = Math.round(subtotal * (COUPONS[couponCode].discount / 100));
  }
  const afterCoupon = subtotal - couponDiscount;
  const gst = Math.round(afterCoupon * 0.18);
  const delivery = getDeliveryCharge(afterCoupon);
  const total = afterCoupon + gst + delivery;
  const savings = items.reduce((sum, item) => {
    const mrp = item.mrp || item.price;
    return sum + (mrp - item.price) * item.quantity;
  }, 0) + couponDiscount;

  return { subtotal, couponDiscount, gst, delivery, total, savings, afterCoupon };
}

export function validateMobile(mobile) {
  return /^[6-9]\d{9}$/.test(mobile);
}

export function validatePincode(pincode) {
  return /^\d{6}$/.test(pincode);
}

export function getEstimatedDeliveryDate(days = 7) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

export const ORDER_STATUS_COLORS = {
  Placed: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  Processing: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Shipped: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  Delivered: 'bg-green-500/20 text-green-400 border-green-500/30',
  Cancelled: 'bg-red-500/20 text-red-400 border-red-500/30',
};

export const ADMIN_AUTH_KEY = 'aquamedi_admin_auth';

export function isAdminAuthenticated() {
  if (typeof window === 'undefined') return false;
  return (
    sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true' ||
    localStorage.getItem(ADMIN_AUTH_KEY) === 'true'
  );
}

export function setAdminAuth(value) {
  if (typeof window === 'undefined') return;
  if (value) {
    sessionStorage.setItem(ADMIN_AUTH_KEY, 'true');
    localStorage.setItem(ADMIN_AUTH_KEY, 'true');
  } else {
    sessionStorage.removeItem(ADMIN_AUTH_KEY);
    localStorage.removeItem(ADMIN_AUTH_KEY);
  }
}

export function getAdminPassword() {
  const env = process.env.NEXT_PUBLIC_ADMIN_PASSWORD;
  if (env && env.trim() && !env.includes('your-')) return env.trim();
  return 'aquamedi@admin123';
}
