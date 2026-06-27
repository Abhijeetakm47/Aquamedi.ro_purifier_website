import { updateProduct } from '../../../lib/productsDb';

function isAuthorized(req) {
  const role = req.headers['x-supplier-role'];
  const apiKey = req.headers['x-api-key'];
  const adminKey = process.env.ADMIN_API_KEY || process.env.NEXT_PUBLIC_ADMIN_PASSWORD;
  return role === 'supplier' || (apiKey && adminKey && apiKey === adminKey);
}

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'PUT') {
    if (!isAuthorized(req)) {
      return res.status(403).json({ error: 'Supplier access required' });
    }

    try {
      const product = await updateProduct(id, req.body);
      return res.status(200).json({ product });
    } catch (err) {
      return res.status(err.message === 'Product not found' ? 404 : 500).json({ error: err.message });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
