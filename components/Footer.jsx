import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { BRAND, CATEGORIES } from '../lib/products';

export default function Footer() {
  return (
    <footer className="border-t border-cyan/10 bg-navy/80 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <img src={BRAND.logo} alt={BRAND.name} className="h-16 mb-4" onError={(e) => { e.target.style.display = 'none'; }} />
          <p className="text-gray-400 mt-2 text-sm">{BRAND.tagline}</p>
          <p className="text-gray-500 text-xs mt-4">10+ years of pure water solutions across 50+ cities in India.</p>
        </div>

        <div>
          <h4 className="font-orbitron text-white mb-4">Categories</h4>
          <ul className="space-y-2">
            {CATEGORIES.map((cat) => (
              <li key={cat.id}>
                <Link href={`/shop?cat=${cat.id}`} className="text-gray-400 hover:text-cyan text-sm transition-colors">
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-orbitron text-white mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/shop" className="text-gray-400 hover:text-cyan">All Products</Link></li>
            <li><Link href="/cart" className="text-gray-400 hover:text-cyan">Cart</Link></li>
            <li><Link href="/checkout" className="text-gray-400 hover:text-cyan">Checkout</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-orbitron text-white mb-4">Contact Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2 text-gray-400">
              <MapPin size={16} className="text-cyan mt-0.5 shrink-0" />
              {BRAND.address}
            </li>
            {BRAND.phone.map((p) => (
              <li key={p}>
                <a href={`tel:${p.replace(/\s/g, '')}`} className="flex items-center gap-2 text-gray-400 hover:text-cyan">
                  <Phone size={16} className="text-cyan" />
                  {p}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${BRAND.email}`} className="flex items-center gap-2 text-gray-400 hover:text-cyan">
                <Mail size={16} className="text-cyan" />
                {BRAND.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cyan/10 py-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} {BRAND.name} RO Water Purifier. All rights reserved.
      </div>
    </footer>
  );
}
