import { getSupabase, isSupabaseConfigured } from '../../config/supabase';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { product_id, product_name, enquiry_type, quantity, company_name, contact_name, email, phone, message } = req.body;

  if (!product_name || !contact_name || !email || !phone) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const enquiry = {
    product_id,
    product_name,
    enquiry_type: enquiry_type || 'quote',
    quantity: quantity || 1,
    company_name,
    contact_name,
    email,
    phone,
    message,
    status: 'pending',
    created_at: new Date().toISOString(),
  };

  const supabase = getSupabase();
  if (supabase && isSupabaseConfigured()) {
    const { data, error } = await supabase.from('enquiries').insert(enquiry).select().single();
    if (error) return res.status(500).json({ error: error.message });
    return res.status(201).json({ enquiry: data });
  }

  return res.status(201).json({ enquiry: { ...enquiry, id: `local-${Date.now()}` } });
}
