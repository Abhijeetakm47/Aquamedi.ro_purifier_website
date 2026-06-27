import { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { Search, Filter } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { CATEGORIES } from '../lib/products';
import { useAuthStore } from '../store/authStore';

export default function Shop() {
  const router = useRouter();
  const { cat } = router.query;
  const user = useAuthStore((s) => s.user);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');
  const [category, setCategory] = useState('');

  useEffect(() => {
    fetch('/api/products')
      .then((r) => r.json())
      .then((data) => setProducts(data.products || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (cat) setCategory(cat);
  }, [cat]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (category) list = list.filter((p) => p.category === category);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.model?.toLowerCase().includes(q) ||
          p.brand?.toLowerCase().includes(q)
      );
    }

    switch (sort) {
      case 'price-low':
        list.sort((a, b) => (a.base_price ?? a.price) - (b.base_price ?? b.price));
        break;
      case 'price-high':
        list.sort((a, b) => (b.base_price ?? b.price) - (a.base_price ?? a.price));
        break;
      case 'name':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        list.sort((a, b) => (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0));
    }
    return list;
  }, [products, category, search, sort]);

  const handleCategoryChange = (catId) => {
    setCategory(catId);
    router.push(catId ? `/shop?cat=${catId}` : '/shop', undefined, { shallow: true });
  };

  return (
    <div className="min-h-screen bg-navy">
      <Navbar />
      <main className="pt-24 pb-16 max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="font-orbitron text-3xl text-white">Product Catalog</h1>
          <p className="text-slate-400 text-sm mt-2">
            B2B wholesale pricing for water purification equipment
            {!user && (
              <span className="ml-1">
                — <Link href="/login" className="text-cyan hover:underline">Login</Link> to view prices
              </span>
            )}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-56 shrink-0">
            <div className="bg-slate-900/60 border border-slate-700/50 rounded-xl p-4 sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <Filter size={14} className="text-slate-500" />
                <h3 className="font-orbitron text-slate-300 text-sm">Categories</h3>
              </div>
              <ul className="space-y-1">
                <li>
                  <button
                    onClick={() => handleCategoryChange('')}
                    className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                      !category ? 'bg-cyan/15 text-cyan' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    All Products
                  </button>
                </li>
                {CATEGORIES.map((c) => (
                  <li key={c.id}>
                    <button
                      onClick={() => handleCategoryChange(c.id)}
                      className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                        category === c.id ? 'bg-cyan/15 text-cyan' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                      }`}
                    >
                      {c.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="flex-1">
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="input-glass pl-10 bg-slate-900/60 border-slate-700/50"
                />
              </div>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="input-glass sm:w-48 bg-slate-900/60 border-slate-700/50"
              >
                <option value="featured">Featured First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name A-Z</option>
              </select>
            </div>

            <p className="text-slate-500 text-sm mb-5">{filtered.length} products</p>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="h-96 bg-slate-800/40 rounded-xl animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}

            {!loading && filtered.length === 0 && (
              <p className="text-center text-slate-500 py-20">No products match your filters.</p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
