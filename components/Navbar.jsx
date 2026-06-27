import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Menu, X, ShoppingCart, Phone, LogIn, LogOut, User } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { BRAND } from '../lib/products';
import CartDrawer from './CartDrawer';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Catalog' },
  { href: '/shop?cat=domestic-ro', label: 'Domestic RO' },
  { href: '/shop?cat=commercial-ro', label: 'Commercial' },
  { href: '/shop?cat=spare-part', label: 'Spare Parts' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const itemCount = useCartStore((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));
  const openDrawer = useCartStore((s) => s.openDrawer);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const router = useRouter();

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-cyan/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center">
              <img
                src={BRAND.logo}
                alt={BRAND.name}
                className="h-12 w-auto object-contain"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </Link>

            <div className="hidden md:flex items-center gap-6">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-cyan ${
                    router.asPath === link.href ? 'text-cyan' : 'text-gray-300'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <a
                href={`tel:${BRAND.phone[0].replace(/\s/g, '')}`}
                className="hidden lg:flex items-center gap-1 text-cyan text-sm hover:text-cyan/80"
              >
                <Phone size={16} />
                {BRAND.phone[0]}
              </a>
              {user ? (
                <div className="hidden sm:flex items-center gap-2">
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <User size={14} />
                    {user.name}
                  </span>
                  <button
                    onClick={() => { logout(); router.push('/shop'); }}
                    className="flex items-center gap-1 text-xs text-slate-400 hover:text-white px-2 py-1 rounded border border-slate-700"
                  >
                    <LogOut size={14} />
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="hidden sm:flex items-center gap-1 text-xs text-cyan hover:text-cyan/80 px-3 py-1.5 rounded border border-cyan/30"
                >
                  <LogIn size={14} />
                  Login
                </Link>
              )}
              <button
                onClick={openDrawer}
                className="relative p-2 rounded-lg border border-cyan/30 hover:bg-cyan/10 transition-colors"
                aria-label="Cart"
              >
                <ShoppingCart size={22} className="text-cyan" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-cyan text-navy text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </button>
              <button
                className="md:hidden p-2 text-cyan"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Menu"
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-cyan/10 bg-navy/95 backdrop-blur-lg">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-6 py-3 text-gray-300 hover:text-cyan hover:bg-cyan/5"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
      <CartDrawer />
    </>
  );
}
