import { fetchProductsFromDB, insertProduct } from '../../../lib/productsDb';
import { PRODUCTS } from '../../../lib/products';

function isSupplierRequest(req) {
  const role = req.headers['x-supplier-role'];
  const apiKey = req.headers['x-api-key'];
  const adminKey = process.env.ADMIN_API_KEY || process.env.NEXT_PUBLIC_ADMIN_PASSWORD;
  return role === 'supplier' || (apiKey && adminKey && apiKey === adminKey);
}

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const products = await fetchProductsFromDB();
      return res.status(200).json({ products: products.length ? products : PRODUCTS });
    } catch (err) {
      return res.status(200).json({ products: PRODUCTS, useLocal: true, error: err.message });
    }
  }

  if (req.method === 'POST') {
    if (!isSupplierRequest(req)) {
      return res.status(403).json({ error: 'Supplier access required' });
    }

    const { name, category, base_price, bulk_pricing, moq, image_url, supplier_id, description, brand, stock } = req.body;
    if (!name || !category || base_price == null) {
      return res.status(400).json({ error: 'name, category, and base_price are required' });
    }

    try {
      const product = await insertProduct({
        name,
        category,
        base_price: Number(base_price),
        bulk_pricing,
        moq: moq ?? 1,
        image_url,
        supplier_id: supplier_id ?? 1,
        description,
        brand,
        stock: stock ?? 0,
      });
      return res.status(201).json({ product });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
