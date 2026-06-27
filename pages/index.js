import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Droplets, Shield, Truck, Wrench, Phone } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import AquamediHero from '../components/home/AquamediHero';
import { BRAND, CATEGORIES } from '../lib/products';
import { getCatalogFeatured } from '../lib/catalog';

const STATS = [
  { value: '10,000+', label: 'Happy Customers' },
  { value: '10+', label: 'Years Experience' },
  { value: '50+', label: 'Cities Served' },
];

const FEATURES = [
  { icon: Truck, title: 'Free Delivery', desc: 'On orders above ₹999' },
  { icon: Wrench, title: 'Free Installation', desc: 'Expert technicians' },
  { icon: Shield, title: 'Warranty', desc: '1 year comprehensive' },
  { icon: Droplets, title: 'AMC Available', desc: 'Annual maintenance' },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    setFeatured(getCatalogFeatured(6));
  }, []);

  return (
    <div className="min-h-screen bg-navy">
      <Navbar />
      <main className="pt-16">
        <AquamediHero />

        {/* Stats */}
        <section className="border-y border-cyan/10 bg-cyan/5">
          <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-3 gap-4">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-orbitron text-2xl md:text-4xl font-bold text-cyan">{s.value}</p>
                <p className="text-gray-400 text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Categories */}
        <section className="max-w-7xl mx-auto px-4 py-16">
          <h2 className="font-orbitron text-3xl text-white text-center mb-10">Shop by Category</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <Link href={`/shop?cat=${cat.id}`} className="glass-card block p-6 text-center hover:scale-105 transition-transform">
                  <span className="text-5xl">{cat.icon}</span>
                  <h3 className="font-orbitron text-white mt-4">{cat.name}</h3>
                  <p className="text-gray-400 text-sm mt-2">{cat.description}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Featured */}
        <section className="max-w-7xl mx-auto px-4 py-16">
          <div className="flex justify-between items-center mb-10">
            <h2 className="font-orbitron text-3xl text-white">Featured Products</h2>
            <Link href="/shop" className="text-cyan hover:underline flex items-center gap-1">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        {/* Features strip */}
        <section className="border-y border-cyan/10">
          <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="flex flex-col items-center text-center gap-3">
                <div className="w-14 h-14 rounded-full glass flex items-center justify-center">
                  <f.icon className="text-cyan" size={28} />
                </div>
                <h3 className="font-orbitron text-white">{f.title}</h3>
                <p className="text-gray-400 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-7xl mx-auto px-4 py-16">
          <div className="glass-card p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan/10 to-transparent" />
            <div className="relative z-10">
              <h2 className="font-orbitron text-2xl md:text-4xl text-white">Need Help Choosing?</h2>
              <p className="text-gray-400 mt-3">Call our experts for free consultation & site visit</p>
              <a
                href={`tel:${BRAND.phone[0].replace(/\s/g, '')}`}
                className="inline-block mt-6 btn-neon text-xl"
              >
                📞 {BRAND.phone[0]}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
