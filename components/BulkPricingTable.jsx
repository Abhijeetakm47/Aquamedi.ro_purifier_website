import { formatPrice } from '../utils/helpers';
import { formatBulkRange } from '../lib/bulkPricing';

export default function BulkPricingTable({ tiers, compact = false }) {
  if (!tiers?.length) return null;

  return (
    <div className={`overflow-hidden rounded-lg border border-slate-700/60 bg-slate-900/40 ${compact ? 'text-xs' : 'text-sm'}`}>
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-700/60 bg-slate-800/50">
            <th className="text-left px-3 py-2 text-slate-400 font-medium">Quantity</th>
            <th className="text-right px-3 py-2 text-slate-400 font-medium">Price</th>
          </tr>
        </thead>
        <tbody>
          {tiers.map((tier, i) => (
            <tr key={i} className="border-b border-slate-700/30 last:border-0">
              <td className="px-3 py-2 text-slate-300">{formatBulkRange(tier)}</td>
              <td className="px-3 py-2 text-right text-emerald-400 font-semibold">{formatPrice(tier.price)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
