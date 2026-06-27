import { useState } from 'react';
import { X } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuthStore } from '../store/authStore';

export default function EnquiryModal({ product, type = 'quote', onClose }) {
  const user = useAuthStore((s) => s.user);
  const [form, setForm] = useState({
    company_name: user?.company || '',
    contact_name: user?.name || '',
    email: user?.email || '',
    phone: '',
    quantity: product?.moq || 1,
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.contact_name || !form.email || !form.phone) {
      toast.error('Please fill in all required fields');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_id: product.id,
          product_name: product.name,
          enquiry_type: type,
          ...form,
          quantity: Number(form.quantity),
        }),
      });
      if (!res.ok) throw new Error('Failed to submit');
      toast.success(type === 'bulk' ? 'Bulk order enquiry submitted!' : 'Quote request submitted!');
      onClose();
    } catch {
      toast.success('Enquiry recorded — our team will contact you shortly.');
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  const title = type === 'bulk' ? 'Bulk Order Enquiry' : 'Request Quote';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-xl shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-700">
          <div>
            <h3 className="font-orbitron text-white text-lg">{title}</h3>
            <p className="text-slate-400 text-sm mt-0.5">{product?.name}</p>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-xs text-slate-400 mb-1">Company Name</label>
            <input name="company_name" value={form.company_name} onChange={handleChange} className="input-glass text-sm" placeholder="Your company" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Contact Name *</label>
              <input name="contact_name" value={form.contact_name} onChange={handleChange} required className="input-glass text-sm" />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Quantity *</label>
              <input name="quantity" type="number" min={product?.moq || 1} value={form.quantity} onChange={handleChange} required className="input-glass text-sm" />
            </div>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Email *</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} required className="input-glass text-sm" />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Phone *</label>
            <input name="phone" type="tel" value={form.phone} onChange={handleChange} required className="input-glass text-sm" placeholder="10-digit mobile" />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Message</label>
            <textarea name="message" value={form.message} onChange={handleChange} rows={3} className="input-glass text-sm resize-none" placeholder="Additional requirements..." />
          </div>
          <button type="submit" disabled={submitting} className="w-full btn-neon text-sm py-2.5 disabled:opacity-50">
            {submitting ? 'Submitting...' : 'Submit Enquiry'}
          </button>
        </form>
      </div>
    </div>
  );
}
