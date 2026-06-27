import { getSupabase, isSupabaseConfigured } from '../config/supabase';
import { PRODUCTS } from './products';
import { generateBulkTiers } from './bulkPricing';

const LOCAL_PRODUCTS_KEY = 'aquamedi_b2b_products';

function getLocalProducts() {
  if (typeof window !== 'undefined') {
    try {
      const data = localStorage.getItem(LOCAL_PRODUCTS_KEY);
      if (data) return JSON.parse(data);
    } catch {
      /* ignore */
    }
  }
  return null;
}

export function saveLocalProducts(products) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(LOCAL_PRODUCTS_KEY, JSON.stringify(products));
}

export async function fetchProductsFromDB() {
  const supabase = getSupabase();
  if (supabase && isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('id', { ascending: true });
    if (!error && data?.length) {
      return data.map(normalizeProduct);
    }
  }
  const local = getLocalProducts();
  return local?.length ? local : PRODUCTS.map(normalizeProduct);
}

export async function insertProduct(product) {
  const payload = toDbPayload(product);
  const supabase = getSupabase();
  if (supabase && isSupabaseConfigured()) {
    const { data, error } = await supabase.from('products').insert(payload).select().single();
    if (error) throw new Error(error.message);
    return normalizeProduct(data);
  }
  const list = (getLocalProducts() || PRODUCTS.map(normalizeProduct)).slice();
  const newProduct = { ...normalizeProduct(product), id: Date.now() };
  list.push(newProduct);
  saveLocalProducts(list);
  return newProduct;
}

export async function updateProduct(id, updates) {
  const payload = toDbPayload(updates);
  const supabase = getSupabase();
  if (supabase && isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('products')
      .update(payload)
      .eq('id', id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return normalizeProduct(data);
  }
  const list = (getLocalProducts() || PRODUCTS.map(normalizeProduct)).slice();
  const idx = list.findIndex((p) => p.id === Number(id));
  if (idx === -1) throw new Error('Product not found');
  list[idx] = { ...list[idx], ...normalizeProduct(updates) };
  saveLocalProducts(list);
  return list[idx];
}

function normalizeProduct(p) {
  const basePrice = Number(p.base_price ?? p.price ?? 0);
  const bulk = p.bulk_pricing?.length ? p.bulk_pricing : generateBulkTiers(basePrice);
  return {
    ...p,
    base_price: basePrice,
    price: basePrice,
    bulk_pricing: bulk,
    moq: p.moq ?? 1,
    supplier_id: p.supplier_id ?? 1,
  };
}

function toDbPayload(product) {
  const basePrice = Number(product.base_price ?? product.price ?? 0);
  return {
    name: product.name,
    model: product.model || product.name,
    category: product.category,
    brand: product.brand || 'Aquamedi',
    base_price: basePrice,
    price: basePrice,
    bulk_pricing: product.bulk_pricing,
    moq: product.moq ?? 1,
    image_url: product.image_url,
    description: product.description || '',
    specifications: product.specifications || {},
    supplier_id: product.supplier_id ?? 1,
    stock: product.stock ?? 0,
    is_featured: product.is_featured ?? false,
    discount_percent: product.discount_percent ?? 0,
  };
}
