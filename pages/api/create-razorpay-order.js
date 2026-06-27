import Razorpay from 'razorpay';
import { keyId, keySecret, isRazorpayConfigured } from '../../config/razorpay';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const { amount } = req.body;
  const amountPaise = Math.round(Number(amount) * 100);

  if (!amountPaise || amountPaise < 100) {
    return res.status(400).json({ success: false, message: 'Invalid amount' });
  }

  if (!isRazorpayConfigured()) {
    return res.status(200).json({
      success: true,
      demo: true,
      key: keyId,
      amount: amountPaise,
      orderId: `order_demo_${Date.now()}`,
      message: 'Razorpay not configured — demo mode. Add keys in .env.local',
    });
  }

  try {
    const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
    const order = await razorpay.orders.create({
      amount: amountPaise,
      currency: 'INR',
      receipt: `aq_${Date.now()}`,
    });
    return res.status(200).json({
      success: true,
      key: keyId,
      amount: amountPaise,
      orderId: order.id,
    });
  } catch (err) {
    console.error('Razorpay order error:', err.message);
    return res.status(200).json({
      success: true,
      demo: true,
      key: keyId,
      amount: amountPaise,
      orderId: `order_demo_${Date.now()}`,
      message: 'Payment gateway unavailable — demo mode active',
    });
  }
}
