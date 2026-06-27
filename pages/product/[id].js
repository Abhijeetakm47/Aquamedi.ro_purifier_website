import { useState, useRef } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { Star, ShoppingCart, Zap, Shield, Truck, Wrench } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ProductCard from '../../components/ProductCard';
import ProductImage from '../../components/ProductImage';
import { getMRP, CATEGORIES } from '../../lib/products';
import { getCatalogProductById, getCatalogProducts } from '../../lib/catalog';
import { formatPrice, getStockInfo } from '../../utils/helpers';
import { useCartStore } from '../../store/cartStore';
import toast from 'react-hot-toast';

export default function ProductDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [qty, setQty] = useState(1);
  const [rotation, setRotation] = useState(0);
  const dragging = useRef(false);
  const startX = useRef(0);
  const addItem = useCartStore((s) => s.addItem);

  if (!router.isReady) {
    return (
      <div className="min-h-screen bg-navy flex items-center justify-center">
        <p className="font-orbitron text-cyan animate-pulse">Loading product...</p>
      </div>
    );
  }

  const product = getCatalogProductById(id);

  if (!product) {
    return (
      <div className="min-h-screen bg-navy flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400">Product not found</p>
          <Link href="/shop" className="btn-neon mt-4 inline-block">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const mrp = getMRP(product);
  const stock = getStockInfo(product.stock);
  const related = getCatalogProducts()
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);
  const catName = CATEGORIES.find((c) => c.id === product.category)?.name;

  const handleMouseDown = (e) => {
    dragging.current = true;
    startX.current = e.clientX || e.touches?.[0]?.clientX;
  };

  const handleMouseMove = (e) => {
    if (!dragging.current) return;
    const x = e.clientX || e.touches?.[0]?.clientX;
    setRotation((r) => r + (x - startX.current) * 0.5);
    startX.current = x;
  };

  const handleMouseUp = () => { dragging.current = false; };

  const addToCart = () => {
    if (product.stock <= 0) return toast.error('Out of stock');
    addItem({ ...product, mrp }, qty);
    toast.success('Added to cart!');
  };

  const buyNow = () => {
    addToCart();
    router.push('/checkout');
  };

  return (
    <div className="min-h-screen bg-navy">
      <Navbar />
      <main className="pt-24 pb-16 max-w-7xl mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-400 mb-6 flex flex-wrap gap-2">
          <Link href="/" className="hover:text-cyan">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-cyan">Shop</Link>
          <span>/</span>
          <Link href={`/shop?cat=${product.category}`} className="hover:text-cyan">{catName}</Link>
          <span>/</span>
          <span className="text-cyan">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* 3D Viewer */}
          <div
            className="viewer-3d glass-card aspect-square flex items-center justify-center p-8"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleMouseDown}
            onTouchMove={handleMouseMove}
            onTouchEnd={handleMouseUp}
          >
            <div style={{ transform: `rotateY(${rotation}deg)`, transformStyle: 'preserve-3d' }}>
              <ProductImage
                src={product.image_url}
                alt={product.name}
                className="max-h-80 w-auto object-contain"
              />
            </div>
            <p className="absolute bottom-4 text-gray-500 text-xs">↔ Drag to rotate</p>
          </div>

          {/* Info */}
          <div>
            <p className="text-cyan/60 text-sm uppercase">{product.brand}</p>
            <h1 className="font-orbitron text-3xl md:text-4xl text-white font-bold mt-1">{product.name}</h1>
            <div className="flex items-center gap-1 mt-2">
              {[1, 2, 3, 4].map((i) => (
                <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
              ))}
              <Star size={16} className="text-gray-600" />
              <span className="text-gray-400 text-sm ml-1">(4.0)</span>
            </div>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-orbitron text-3xl text-cyan">{formatPrice(product.price)}</span>
              {mrp > product.price && (
                <>
                  <span className="text-gray-500 line-through text-lg">{formatPrice(mrp)}</span>
                  <span className="text-green-400 text-sm">Save {formatPrice(mrp - product.price)}</span>
                </>
              )}
            </div>

            <span className={`inline-block mt-3 text-xs px-3 py-1 rounded border ${
              stock.level === 'out' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
              stock.level === 'low' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
              'bg-green-500/20 text-green-400 border-green-500/30'
            }`}>
              {stock.level === 'in' ? 'In Stock' : stock.label}
            </span>

            <p className="text-gray-400 mt-4 leading-relaxed">{product.description}</p>

            {/* Qty */}
            <div className="flex items-center gap-4 mt-6">
              <span className="text-gray-400">Quantity:</span>
              <div className="flex items-center border border-cyan/30 rounded-lg">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-4 py-2 hover:bg-cyan/10"
                >−</button>
                <span className="w-12 text-center">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                  className="px-4 py-2 hover:bg-cyan/10"
                  disabled={qty >= product.stock}
                >+</button>
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <button onClick={addToCart} disabled={product.stock <= 0} className="flex-1 btn-neon flex items-center justify-center gap-2 disabled:opacity-40">
                <ShoppingCart size={18} /> Add to Cart
              </button>
              <button onClick={buyNow} disabled={product.stock <= 0} className="flex-1 btn-ghost flex items-center justify-center gap-2 disabled:opacity-40">
                <Zap size={18} /> Buy Now
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 mt-6">
              {[
                { icon: Shield, label: 'Warranty' },
                { icon: Truck, label: 'Free Delivery' },
                { icon: Wrench, label: 'Free Install' },
              ].map((b) => (
                <div key={b.label} className="glass-card p-3 text-center text-xs">
                  <b.icon className="text-cyan mx-auto mb-1" size={20} />
                  {b.label}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Specs */}
        {product.specifications && (
          <section className="mt-16">
            <h2 className="font-orbitron text-2xl text-white mb-4">Specifications</h2>
            <div className="glass-card overflow-hidden">
              <table className="w-full text-sm">
                <tbody>
                  {Object.entries(product.specifications).map(([key, val]) => (
                    <tr key={key} className="border-b border-cyan/5">
                      <td className="p-4 text-gray-400 w-1/3">{key}</td>
                      <td className="p-4 text-white">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="font-orbitron text-2xl text-white mb-6">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
