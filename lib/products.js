import { generateBulkTiers } from './bulkPricing';

export const BRAND = {
  name: 'Aquamedi',
  tagline: 'B2B Water Purification Marketplace',
  email: 'info@aquamedi.in',
  phone: ['+91 9534813159', '+91 9801613843'],
  address: '4B Patlipura Colony, Patna, Near Ruban Hospital',
  logo: '/images/logo.png',
};

export const CATEGORIES = [
  { id: 'domestic-ro', name: 'Domestic RO', icon: '🏠', description: 'Home & office RO water purifiers' },
  { id: 'commercial-ro', name: 'Commercial RO', icon: '🏭', description: 'High-capacity RO plants for businesses' },
  { id: 'spare-part', name: 'Spare Parts', icon: '🔧', description: 'Pumps, membranes & genuine spare parts' },
];

export const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry',
];

export const COUPONS = {
  AQUA10: { code: 'AQUA10', discount: 10, label: '10% off' },
  PURE15: { code: 'PURE15', discount: 15, label: '15% off' },
  FIRST5: { code: 'FIRST5', discount: 5, label: '5% off' },
};

const defaultSpecs = (model, type) => ({
  'Purification Technology': 'RO + UV + UF + TDS Controller',
  'Storage Capacity': type === 'commercial' ? 'N/A (Continuous flow)' : '8 Litres',
  'Purification Capacity': type === 'commercial' ? model : 'Up to 15 L/hr',
  'Power Consumption': type === 'commercial' ? '3-15 kW' : '45W',
  'Warranty': type === 'commercial' ? '1 Year' : '1 Year on product, 6 months on filters',
  'Installation': 'Free installation included',
  'Made In': 'India',
});

function buildProduct({
  id, name, category, basePrice, supplierId = 1, brand = 'Aquamedi',
  moq = 1, imageUrl, description, specifications, isFeatured = false, stock = 10,
}) {
  const base_price = basePrice;
  return {
    id,
    name,
    model: name,
    category,
    brand,
    base_price,
    price: base_price,
    bulk_pricing: generateBulkTiers(base_price),
    moq,
    supplier_id: supplierId,
    discount_percent: 0,
    stock,
    is_featured: isFeatured,
    image_url: imageUrl || `/images/placeholder.svg`,
    description,
    specifications,
  };
}

export const PRODUCTS = [
  buildProduct({
    id: 1, name: 'Laguna', category: 'domestic-ro', basePrice: 17599, moq: 1,
    imageUrl: 'https://nexuswaterpurifier.com/wp-content/uploads/2024/11/Aquatica-Black-Front.jpg', isFeatured: true, stock: 15,
    description: 'Premium domestic RO water purifier with 8-stage purification and smart LED display.',
    specifications: { ...defaultSpecs('Laguna', 'domestic'), Stages: '8 Stage Purification', 'TDS Reduction': 'Up to 95%' },
  }),
  buildProduct({
    id: 2, name: 'Organic', category: 'domestic-ro', basePrice: 16699, moq: 1,
    imageUrl: 'https://nexuswaterpurifier.com/wp-content/uploads/2025/01/1-300x300.png', isFeatured: true, stock: 12,
    description: 'Eco-friendly RO purifier with mineral retention technology for healthy drinking water.',
    specifications: { ...defaultSpecs('Organic', 'domestic'), Stages: '7 Stage Purification', 'Mineral Retention': 'Yes' },
  }),
  buildProduct({
    id: 3, name: 'Neptune', category: 'domestic-ro', basePrice: 18999, moq: 1,
    imageUrl: 'https://nexuswaterpurifier.com/wp-content/uploads/2024/12/BRIO-PRO-1-300x300.png', isFeatured: true, stock: 10,
    description: 'Advanced RO system with UV sterilization and copper-infused alkaline water.',
    specifications: { ...defaultSpecs('Neptune', 'domestic'), Stages: '9 Stage Purification', Alkaline: 'Copper Infused' },
  }),
  buildProduct({
    id: 4, name: 'Rio', category: 'domestic-ro', basePrice: 15599, moq: 1,
    imageUrl: 'https://nexuswaterpurifier.com/wp-content/uploads/2024/11/3-1.png', isFeatured: true, stock: 20,
    description: 'Compact and stylish RO purifier perfect for small families and apartments.',
    specifications: { ...defaultSpecs('Rio', 'domestic'), Stages: '6 Stage Purification', Design: 'Wall Mount Compact' },
  }),
  buildProduct({
    id: 5, name: '25 LPH RO Plant', category: 'commercial-ro', basePrice: 25000, moq: 1,
    imageUrl: 'https://nexuswaterpurifier.com/wp-content/uploads/2024/11/NEXUS_25_LPH.93-300x300.png', isFeatured: true, stock: 5,
    description: 'Commercial RO plant with 25 litres per hour capacity for small offices and shops.',
    specifications: { ...defaultSpecs('25 LPH', 'commercial'), Capacity: '25 LPH', 'Ideal For': 'Small offices, shops' },
  }),
  buildProduct({
    id: 6, name: '50 LPH RO Plant', category: 'commercial-ro', basePrice: 35000, moq: 1,
    imageUrl: 'https://nexuswaterpurifier.com/wp-content/uploads/2024/11/NEXUS_50_LPH.96-300x300.png', stock: 4,
    description: 'Mid-range commercial RO plant delivering 50 litres per hour of pure water.',
    specifications: { ...defaultSpecs('50 LPH', 'commercial'), Capacity: '50 LPH', 'Ideal For': 'Restaurants, clinics' },
  }),
  buildProduct({
    id: 7, name: '100 LPH RO Plant', category: 'commercial-ro', basePrice: 55000, moq: 1,
    imageUrl: 'https://nexuswaterpurifier.com/wp-content/uploads/2025/07/Artboard-2-13-300x300.png', isFeatured: true, stock: 3,
    description: 'High-efficiency 100 LPH RO plant for medium commercial establishments.',
    specifications: { ...defaultSpecs('100 LPH', 'commercial'), Capacity: '100 LPH', 'Ideal For': 'Hotels, schools' },
  }),
  buildProduct({
    id: 8, name: '250 LPH RO Plant', category: 'commercial-ro', basePrice: 95000, moq: 1,
    imageUrl: 'https://nexuswaterpurifier.com/wp-content/uploads/2024/11/Dispense.jpg', stock: 2,
    description: 'Industrial-grade 250 LPH RO plant for large commercial operations.',
    specifications: { ...defaultSpecs('250 LPH', 'commercial'), Capacity: '250 LPH', 'Ideal For': 'Factories, hospitals' },
  }),
  buildProduct({
    id: 9, name: '500 LPH RO Plant', category: 'commercial-ro', basePrice: 125000, moq: 1,
    imageUrl: 'https://nexuswaterpurifier.com/wp-content/uploads/2025/02/Artboard-1-9-300x300.jpg', stock: 2,
    description: 'Heavy-duty 500 LPH RO plant for large-scale water purification needs.',
    specifications: { ...defaultSpecs('500 LPH', 'commercial'), Capacity: '500 LPH', 'Ideal For': 'Large hotels, industries' },
  }),
  buildProduct({
    id: 10, name: '1000 LPH RO Plant', category: 'commercial-ro', basePrice: 175000, moq: 1,
    imageUrl: 'https://nexuswaterpurifier.com/wp-content/uploads/2024/11/1-1.png', isFeatured: true, stock: 1,
    description: 'Maximum capacity 1000 LPH RO plant for industrial and municipal applications.',
    specifications: { ...defaultSpecs('1000 LPH', 'commercial'), Capacity: '1000 LPH', 'Ideal For': 'Industries, municipalities' },
  }),
  buildProduct({
    id: 11, name: 'Grand Forest-100 Pump', category: 'spare-part', basePrice: 2000, supplierId: 2,
    brand: 'Grand Forest', moq: 5, imageUrl: 'https://nexuswaterpurifier.com/wp-content/uploads/2024/11/IMG-20230704-WA0058-300x300.jpg', stock: 30,
    description: 'High-performance 100 GPD booster pump for RO water purifier systems.',
    specifications: { 'Flow Rate': '100 GPD', Voltage: '24V DC', Pressure: '80-100 PSI', Warranty: '6 Months' },
  }),
  buildProduct({
    id: 12, name: 'Grand Forest-75', category: 'spare-part', basePrice: 1800, supplierId: 2,
    brand: 'Grand Forest', moq: 5, imageUrl: 'https://nexuswaterpurifier.com/wp-content/uploads/2024/11/IMG-20230704-WA0066-300x300.jpg', stock: 20,
    description: 'Grand Forest-75 performance membrane for standard RO purifiers.',
    specifications: { Type: 'RO Membrane', Capacity: '75 GPD', Life: '1-2 Years' },
  }),
  buildProduct({
    id: 13, name: 'Nexus-100', category: 'spare-part', basePrice: 1500, supplierId: 3,
    brand: 'Nexus', moq: 10, imageUrl: 'https://nexuswaterpurifier.com/wp-content/uploads/2024/11/IMG-20230704-WA0047-300x300.jpg', stock: 30,
    description: 'Nexus 100 GPD RO membrane — reliable replacement for most domestic units.',
    specifications: { Type: 'RO Membrane', Brand: 'Nexus', Capacity: '100 GPD' },
  }),
  buildProduct({
    id: 14, name: 'AQNQ-100', category: 'spare-part', basePrice: 2500, supplierId: 4,
    brand: 'AQNQ', moq: 10, imageUrl: 'https://nexuswaterpurifier.com/wp-content/uploads/2024/11/IMG-20230704-WA0068-300x300.jpg', stock: 15,
    description: 'Premium AQNQ-100 membrane with extended life and superior TDS reduction.',
    specifications: { Type: 'RO Membrane', Brand: 'AQNQ', Capacity: '100 GPD', 'TDS Reduction': '98%' },
  }),
];

export function getProductById(id) {
  return PRODUCTS.find((p) => p.id === Number(id));
}

export function getProductsByCategory(category) {
  if (!category) return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === category);
}

export function getRelatedProducts(productId, limit = 4) {
  const product = getProductById(productId);
  if (!product) return [];
  return PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, limit);
}

export function getFeaturedProducts(limit = 6) {
  return PRODUCTS.filter((p) => p.is_featured).slice(0, limit);
}

export function getMRP(product) {
  const price = product.base_price ?? product.price;
  if (!product.discount_percent) return price;
  return Math.round(price / (1 - product.discount_percent / 100));
}

export function getSalePrice(product) {
  return product.base_price ?? product.price;
}

export function getCategoryName(categoryId) {
  return CATEGORIES.find((c) => c.id === categoryId)?.name || categoryId;
}

export const DEMO_ORDERS = [
  {
    id: 'demo-1', order_id: 'AQ-284719', customer_name: 'Rajesh Kumar', mobile: '9876543210',
    email: 'rajesh@email.com', city: 'Patna', state: 'Bihar', pincode: '800001',
    address: 'Boring Road, Patna', items: [{ name: 'Laguna', quantity: 1, price: 17599 }],
    subtotal: 17599, gst: 3168, delivery_charge: 0, total: 20767,
    payment_method: 'COD', payment_status: 'pending', order_status: 'Placed',
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'demo-2', order_id: 'AQ-284720', customer_name: 'Priya Singh', mobile: '9123456789',
    email: '', city: 'Gaya', state: 'Bihar', pincode: '823001',
    address: 'Station Road, Gaya', items: [{ name: 'Rio', quantity: 1, price: 15599 }],
    subtotal: 15599, gst: 2808, delivery_charge: 0, total: 18407,
    payment_method: 'Online', payment_status: 'paid', order_status: 'Processing',
    created_at: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'demo-3', order_id: 'AQ-284721', customer_name: 'Amit Verma', mobile: '9988776655',
    email: 'amit@v.com', city: 'Muzaffarpur', state: 'Bihar', pincode: '842001',
    address: 'Mithapur, Muzaffarpur', items: [{ name: '100 LPH RO Plant', quantity: 1, price: 55000 }],
    subtotal: 55000, gst: 9900, delivery_charge: 0, total: 64900,
    payment_method: 'Online', payment_status: 'paid', order_status: 'Shipped',
    created_at: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: 'demo-4', order_id: 'AQ-284722', customer_name: 'Sunita Devi', mobile: '9765432109',
    email: '', city: 'Bhagalpur', state: 'Bihar', pincode: '812001',
    address: 'Kachari Chowk', items: [{ name: 'Nexus-100', quantity: 2, price: 1500 }],
    subtotal: 3000, gst: 540, delivery_charge: 99, total: 3639,
    payment_method: 'COD', payment_status: 'pending', order_status: 'Delivered',
    created_at: new Date(Date.now() - 86400000 * 10).toISOString(),
  },
];
