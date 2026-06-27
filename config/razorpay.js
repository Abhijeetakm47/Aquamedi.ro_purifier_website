export const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'YOUR_RAZORPAY_KEY_ID';
export const keySecret = process.env.RAZORPAY_KEY_SECRET || 'YOUR_RAZORPAY_KEY_SECRET';

export const isRazorpayConfigured = () =>
  keyId &&
  keySecret &&
  !keyId.includes('YOUR_RAZORPAY') &&
  !keySecret.includes('YOUR_RAZORPAY');
