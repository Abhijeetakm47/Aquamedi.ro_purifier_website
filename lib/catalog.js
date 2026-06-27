import { PRODUCTS, getProductById as getStaticProductById, getFeaturedProducts as getStaticFeatured } from './products';
import { getProductOverrides } from './orders';

/** Client-aware product list (admin overrides + static seed). */
export function getCatalogProducts() {
  if (typeof window !== 'undefined') {
    const overrides = getProductOverrides();
    if (overrides?.length) return overrides;
  }
  return PRODUCTS;
}

export function getCatalogProductById(id) {
  const numId = Number(id);
  if (!id || Number.isNaN(numId)) return null;
  const list = getCatalogProducts();
  return list.find((p) => p.id === numId) || getStaticProductById(numId);
}

export function getCatalogFeatured(limit = 6) {
  const list = getCatalogProducts();
  return list.filter((p) => p.is_featured).slice(0, limit);
}
