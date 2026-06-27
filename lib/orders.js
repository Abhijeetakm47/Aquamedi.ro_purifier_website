import { getSupabase, isSupabaseConfigured } from '../config/supabase';
import { DEMO_ORDERS } from './products';
import { generateOrderId } from '../utils/helpers';

const ORDERS_STORAGE_KEY = 'aquamedi_orders';
const PRODUCTS_STORAGE_KEY = 'aquamedi_products_override';

export function getLocalOrders() {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(ORDERS_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveLocalOrder(order) {
  const orders = getLocalOrders();
  orders.unshift(order);
  localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  if (typeof sessionStorage !== 'undefined') {
    sessionStorage.setItem('aquamedi_last_order', JSON.stringify(order));
  }
  return order;
}

export function getLastOrder() {
  if (typeof window === 'undefined') return null;
  try {
    const data = sessionStorage.getItem('aquamedi_last_order');
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

async function withTimeout(promise, ms = 4000) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Supabase request timeout')), ms)
    ),
  ]);
}

export async function fetchOrders() {
  const supabase = getSupabase();
  if (supabase && isSupabaseConfigured()) {
    try {
      const { data, error } = await withTimeout(
        supabase.from('orders').select('*').order('created_at', { ascending: false })
      );
      if (!error && data?.length) return data;
    } catch {
      /* fall through to local/demo */
    }
  }
  const local = getLocalOrders();
  return local.length ? local : DEMO_ORDERS;
}

export async function saveOrder(orderData) {
  const order = {
    ...orderData,
    order_id: orderData.order_id || generateOrderId(),
    order_status: orderData.order_status || 'Placed',
    payment_status: orderData.payment_status || (orderData.payment_method === 'Online' ? 'paid' : 'pending'),
    created_at: new Date().toISOString(),
  };

  const supabase = getSupabase();
  if (supabase && isSupabaseConfigured()) {
    const { data, error } = await supabase.from('orders').insert(order).select().single();
    if (!error && data) {
      saveLocalOrder(data);
      return data;
    }
  }

  const saved = { id: `local-${Date.now()}`, ...order };
  saveLocalOrder(saved);
  return saved;
}

export async function updateOrderStatus(orderId, status) {
  const supabase = getSupabase();
  if (supabase && isSupabaseConfigured()) {
    await supabase.from('orders').update({ order_status: status }).eq('order_id', orderId);
  }
  const orders = getLocalOrders();
  const updated = orders.map((o) =>
    o.order_id === orderId ? { ...o, order_status: status } : o
  );
  localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
  return true;
}

export function getProductOverrides() {
  if (typeof window === 'undefined') return null;
  try {
    const data = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function saveProductOverrides(products) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
}

export async function fetchProductsFromDB() {
  const supabase = getSupabase();
  if (supabase && isSupabaseConfigured()) {
    const { data, error } = await supabase.from('products').select('*').order('id');
    if (!error && data?.length) return data;
  }
  return null;
}
