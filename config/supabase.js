import { createClient } from '@supabase/supabase-js';

export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
export const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

const PLACEHOLDER_MARKERS = [
  'your_supabase',
  'your-supabase',
  'your-project',
  'your_project',
  'xxxxxxxx',
  'placeholder',
  'example.com',
  'changeme',
];

function looksLikePlaceholder(value) {
  if (!value) return true;
  const v = value.toLowerCase();
  if (v.includes('your_supabase') || v.includes('your-supabase')) return true;
  return PLACEHOLDER_MARKERS.some((m) => v.includes(m));
}

export const isSupabaseConfigured = () => {
  if (!supabaseUrl || !supabaseKey) return false;
  if (looksLikePlaceholder(supabaseUrl) || looksLikePlaceholder(supabaseKey)) return false;
  if (!supabaseUrl.startsWith('https://') || supabaseUrl.length < 20) return false;
  if (supabaseKey.length < 20) return false;
  return true;
};

export function getSupabase() {
  if (!isSupabaseConfigured()) return null;
  return createClient(supabaseUrl, supabaseKey);
}
