-- Aquamedi E-commerce Schema
-- Run in Supabase SQL Editor

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  model TEXT,
  category TEXT NOT NULL CHECK (category IN ('domestic-ro', 'commercial-ro', 'spare-part')),
  brand TEXT DEFAULT 'Aquamedi',
  price NUMERIC(12, 2) NOT NULL,
  base_price NUMERIC(12, 2) NOT NULL,
  bulk_pricing JSONB DEFAULT '[]',
  moq INT DEFAULT 1,
  supplier_id INT DEFAULT 1,
  mrp NUMERIC(12, 2),
  discount_percent INT DEFAULT 0 CHECK (discount_percent >= 0 AND discount_percent <= 99),
  stock INT NOT NULL DEFAULT 0,
  image_url TEXT,
  description TEXT,
  specifications JSONB DEFAULT '{}',
  is_featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id TEXT UNIQUE NOT NULL,
  customer_name TEXT NOT NULL,
  mobile TEXT NOT NULL,
  email TEXT,
  address TEXT NOT NULL,
  address_line2 TEXT,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  pincode TEXT NOT NULL,
  landmark TEXT,
  items JSONB NOT NULL DEFAULT '[]',
  subtotal NUMERIC(12, 2) NOT NULL,
  gst NUMERIC(12, 2) NOT NULL DEFAULT 0,
  delivery_charge NUMERIC(12, 2) NOT NULL DEFAULT 0,
  coupon_code TEXT,
  coupon_discount NUMERIC(12, 2) DEFAULT 0,
  total NUMERIC(12, 2) NOT NULL,
  payment_method TEXT NOT NULL CHECK (payment_method IN ('COD', 'Online')),
  payment_status TEXT DEFAULT 'pending',
  razorpay_order_id TEXT,
  razorpay_payment_id TEXT,
  order_status TEXT DEFAULT 'Placed' CHECK (order_status IN ('Placed', 'Processing', 'Shipped', 'Delivered', 'Cancelled')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed products
INSERT INTO products (id, name, model, category, brand, price, mrp, discount_percent, stock, image_url, description, is_featured, specifications) VALUES
(1, 'Laguna', 'Laguna', 'domestic-ro', 'Aquamedi', 17599, 19554, 10, 15, 'https://www.aquamedi.co.in/admin/gallery/up.php', 'Premium domestic RO water purifier.', true, '{"Stages":"8 Stage"}'),
(2, 'Organic', 'Organic', 'domestic-ro', 'Aquamedi', 16699, 18151, 8, 12, 'https://www.aquamedi.co.in/admin/gallery/organic.jpg', 'Eco-friendly RO purifier.', true, '{}'),
(3, 'Neptune', 'Neptune', 'domestic-ro', 'Aquamedi', 18999, 19999, 5, 10, 'https://www.aquamedi.co.in/admin/gallery/neptune.jpg', 'Advanced RO with UV.', true, '{}'),
(4, 'Rio', 'Rio', 'domestic-ro', 'Aquamedi', 15599, 17726, 12, 20, 'https://www.aquamedi.co.in/admin/gallery/alfa.jpg', 'Compact RO purifier.', true, '{}'),
(5, '25-LPH RO Plant', '25-LPH', 'commercial-ro', 'Aquamedi', 25000, 25000, 0, 5, 'https://www.aquamedi.co.in/admin/gallery/25-LPH-%20new%20images.jpg', '25 LPH commercial plant.', true, '{}'),
(6, '50-LPH RO Plant', '50-LPH', 'commercial-ro', 'Aquamedi', 35000, 35000, 0, 4, 'https://www.aquamedi.co.in/admin/gallery/50-LPH%20new%20img.jpg', '50 LPH commercial plant.', false, '{}'),
(7, '100-LPH RO Plant', '100-LPH', 'commercial-ro', 'Aquamedi', 55000, 55000, 0, 3, 'https://www.aquamedi.co.in/admin/gallery/100-lph-ro%20new%20image.jpg', '100 LPH commercial plant.', true, '{}'),
(8, '250-LPH RO Plant', '250-LPH', 'commercial-ro', 'Aquamedi', 95000, 95000, 0, 2, 'https://www.aquamedi.co.in/admin/gallery/250-lph-ro-new%20image.jpg', '250 LPH commercial plant.', false, '{}'),
(9, '500-LPH RO Plant', '500-LPH', 'commercial-ro', 'Aquamedi', 125000, 125000, 0, 2, 'https://www.aquamedi.co.in/admin/gallery/500-lph-ro%20new%20image.jpg', '500 LPH commercial plant.', false, '{}'),
(10, '1000-LPH RO Plant', '1000-LPH', 'commercial-ro', 'Aquamedi', 175000, 175000, 0, 1, 'https://www.aquamedi.co.in/admin/gallery/1000-lph-ro%20new%20image.jpg', '1000 LPH commercial plant.', true, '{}'),
(11, 'Grand Forest-100', 'Grand Forest-100', 'pump', 'Grand Forest', 2000, 2105, 5, 30, 'https://www.aquamedi.co.in/admin/pump/nexus-100%20gpd%202.jpg', '100 GPD booster pump.', false, '{}'),
(12, 'GF-100', 'GF-100', 'spare-part', 'Grand Forest', 2000, 2000, 0, 25, 'https://www.aquamedi.co.in/admin/spare/nexus-100%20gpd%202.jpg', 'GF-100 spare membrane.', false, '{}'),
(13, 'GF-75', 'GF-75', 'spare-part', 'Grand Forest', 1800, 1800, 0, 20, 'https://www.aquamedi.co.in/admin/spare/Nexus%20perfomers.jpg', 'GF-75 membrane.', false, '{}'),
(14, 'Nexus-100', 'Nexus-100', 'spare-part', 'Nexus', 1500, 1500, 0, 30, 'https://www.aquamedi.co.in/admin/spare/nexus-100%20gpd.jpg', 'Nexus 100 GPD membrane.', false, '{}'),
(15, 'AQNQ-100', 'AQNQ-100', 'spare-part', 'AQNQ', 2500, 2500, 0, 15, 'https://www.aquamedi.co.in/admin/spare/nexus-100%20gpd%201.jpg', 'AQNQ-100 premium membrane.', false, '{}')
ON CONFLICT (id) DO NOTHING;

SELECT setval('products_id_seq', (SELECT MAX(id) FROM products));

-- RLS
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Products are viewable by everyone" ON products FOR SELECT USING (true);
CREATE POLICY "Products are insertable by authenticated" ON products FOR INSERT WITH CHECK (true);
CREATE POLICY "Products are updatable by authenticated" ON products FOR UPDATE USING (true);
CREATE POLICY "Products are deletable by authenticated" ON products FOR DELETE USING (true);

CREATE POLICY "Orders are insertable by everyone" ON orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Orders are viewable by everyone" ON orders FOR SELECT USING (true);
CREATE POLICY "Orders are updatable by everyone" ON orders FOR UPDATE USING (true);
