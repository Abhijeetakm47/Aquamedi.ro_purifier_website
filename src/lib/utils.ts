export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatINRNumber(amount: number): string {
  return amount.toLocaleString('en-IN');
}

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://aquamedi.co.in';

export const COLORS = {
  primary: '#0ea5e9',
  background: '#0f172a',
  cardBg: 'linear-gradient(145deg, #1e293b, #0f172a)',
  textPrimary: '#e2e8f0',
  textSecondary: '#94a3b8',
  textMuted: '#64748b',
  borderGlow: 'rgba(14,165,233,0.2)',
} as const;
