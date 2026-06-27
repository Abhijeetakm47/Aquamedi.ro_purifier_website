/** Generate standard B2B bulk pricing tiers from base price. */
export function generateBulkTiers(basePrice) {
  const base = Number(basePrice);
  if (!base || isNaN(base)) {
    return [
      { min: 1, max: 5, price: 0 },
      { min: 6, max: 20, price: 0 },
      { min: 21, max: null, price: 0 },
    ];
  }
  return [
    { min: 1, max: 5, price: base },
    { min: 6, max: 20, price: Math.round(base * 0.9375) },
    { min: 21, max: null, price: Math.round(base * 0.8523) },
  ];
}

export function formatBulkRange(tier) {
  if (tier.max == null) return `${tier.min}+`;
  return `${tier.min}–${tier.max}`;
}

export function getPriceForQuantity(product, quantity) {
  const qty = Number(quantity);
  const tiers = product.bulk_pricing || generateBulkTiers(product.base_price || product.price);
  const tier = tiers.find((t) => {
    if (t.max == null) return qty >= t.min;
    return qty >= t.min && qty <= t.max;
  });
  return tier?.price ?? product.base_price ?? product.price;
}
