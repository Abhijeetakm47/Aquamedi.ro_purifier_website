import { getSupabase, isSupabaseConfigured } from '../../config/supabase';

export default async function handler(req, res) {
  const supabase = getSupabase();

  if (req.method === 'GET') {
    if (supabase && isSupabaseConfigured()) {
      const { data, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
      if (!error) return res.status(200).json({ orders: data });
    }
    return res.status(200).json({ orders: [], useLocal: true });
  }

  if (req.method === 'POST') {
    const order = req.body;
    if (supabase && isSupabaseConfigured()) {
      const { data, error } = await supabase.from('orders').insert(order).select().single();
      if (error) return res.status(500).json({ error: error.message });
      return res.status(201).json({ order: data });
    }
    return res.status(201).json({ order: { ...order, id: `local-${Date.now()}` } });
  }

  if (req.method === 'PATCH') {
    const { order_id, order_status } = req.body;
    if (supabase && isSupabaseConfigured()) {
      await supabase.from('orders').update({ order_status }).eq('order_id', order_id);
    }
    return res.status(200).json({ success: true });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
