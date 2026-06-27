import { useState } from 'react';
import Link from 'next/link';
import { Building2, Lock, Package } from 'lucide-react';
import ProductImage from './ProductImage';
import BulkPricingTable from './BulkPricingTable';
import EnquiryModal from './EnquiryModal';
import { formatPrice } from '../utils/helpers';
import { getCategoryName } from '../lib/products';
import { getSupplierById } from '../lib/suppliers';
import { generateBulkTiers } from '../lib/bulkPricing';
import { useAuthStore } from '../store/authStore';

export default function ProductCard({ product }) {
  const user = useAuthStore((s) => s.user);
  const isLoggedIn = !!user;
  const [enquiryType, setEnquiryType] = useState(null);

  const supplier = getSupplierById(product.supplier_id);
  const categoryName = getCategoryName(product.category);
  const basePrice = product.base_price ?? product.price;
  const tiers = product.bulk_pricing?.length ? product.bulk_pricing : generateBulkTiers(basePrice);

  const openEnquiry = (type) => setEnquiryType(type);
  const closeEnquiry = () => setEnquiryType(null);

  return (
    <>
      <article className="flex flex-col h-full bg-slate-900/60 border border-slate-700/50 rounded-xl overflow-hidden hover:border-slate-600 transition-colors">
        <Link href={`/product/${product.id}`} className="block">
          <div className="relative aspect-[4/3] bg-slate-800/50 overflow-hidden">
            <ProductImage
              src={product.image_url}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-contain p-4 hover:scale-105 transition-transform duration-300"
            />
            {product.is_featured && (
              <span className="absolute top-2 left-2 text-[10px] font-semibold uppercase tracking-wider bg-emerald-600/90 text-white px-2 py-0.5 rounded">
                Featured
              </span>
            )}
          </div>
        </Link>

        <div className="flex flex-col flex-1 p-4 space-y-3">
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider">{categoryName}</p>
            <h3 className="font-orbitron text-white font-semibold text-base mt-0.5 leading-snug">{product.name}</h3>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Building2 size={12} className="shrink-0" />
            <span>{supplier.name}</span>
            {supplier.verified && (
              <span className="text-emerald-500 font-medium">Verified</span>
            )}
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Package size={12} />
            <span>MOQ: <strong className="text-slate-300">{product.moq ?? 1} units</strong></span>
          </div>

          {isLoggedIn ? (
            <div className="space-y-2">
              <div>
                <p className="text-xs text-slate-500 mb-0.5">Base Price</p>
                <p className="text-emerald-400 font-bold text-xl">{formatPrice(basePrice)}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1.5">Bulk Pricing</p>
                <BulkPricingTable tiers={tiers} compact />
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2 py-3 px-3 rounded-lg bg-slate-800/60 border border-slate-700/50">
              <Lock size={14} className="text-slate-500 shrink-0" />
              <p className="text-sm text-slate-400">
                <Link href="/login" className="text-cyan hover:underline">Login</Link>
                {' '}to view pricing
              </p>
            </div>
          )}

          <div className="flex gap-2 mt-auto pt-1">
            <button
              onClick={() => openEnquiry('quote')}
              className="flex-1 btn-ghost text-xs py-2 px-3"
            >
              Request Quote
            </button>
            <button
              onClick={() => openEnquiry('bulk')}
              className="flex-1 btn-neon text-xs py-2 px-3"
            >
              Bulk Order
            </button>
          </div>
        </div>
      </article>

      {enquiryType && (
        <EnquiryModal product={product} type={enquiryType} onClose={closeEnquiry} />
      )}
    </>
  );
}
