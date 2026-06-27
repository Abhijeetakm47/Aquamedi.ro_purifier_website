-- B2B Product Catalog Schema Migration
-- Run in Supabase SQL Editor after initial schema

-- Add B2B columns to products table
ALTER TABLE products ADD COLUMN IF NOT EXISTS base_price NUMERIC(12, 2);
ALTER TABLE products ADD COLUMN IF NOT EXISTS bulk_pricing JSONB DEFAULT '[]';
ALTER TABLE products ADD COLUMN IF NOT EXISTS moq INT DEFAULT 1;
ALTER TABLE products ADD COLUMN IF NOT EXISTS supplier_id INT DEFAULT 1;

-- Sync base_price from existing price column
UPDATE products SET base_price = price WHERE base_price IS NULL;

-- Make base_price NOT NULL after sync
ALTER TABLE products ALTER COLUMN base_price SET NOT NULL;

-- Suppliers reference table
CREATE TABLE IF NOT EXISTS suppliers (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  location TEXT,
  phone TEXT,
  email TEXT,
  verified BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO suppliers (id, name, location, phone, email, verified) VALUES
(1, 'Aquamedi', 'Patna, Bihar', '+91 9534813159', 'info@aquamedi.in', true),
(2, 'Grand Forest', 'India', '+91 9801613843', NULL, true),
(3, 'Nexus', 'India', NULL, NULL, true),
(4, 'AQNQ', 'India', NULL, NULL, true)
ON CONFLICT (id) DO NOTHING;

SELECT setval('suppliers_id_seq', (SELECT MAX(id) FROM suppliers));

-- Enquiries table for B2B quote requests
CREATE TABLE IF NOT EXISTS enquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id INT REFERENCES products(id),
  product_name TEXT NOT NULL,
  enquiry_type TEXT NOT NULL CHECK (enquiry_type IN ('quote', 'bulk')),
  quantity INT NOT NULL DEFAULT 1,
  company_name TEXT,
  contact_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  message TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'contacted', 'closed')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Enquiries insertable by everyone" ON enquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "Enquiries viewable by authenticated" ON enquiries FOR SELECT USING (true);

-- Update product seed data with B2B fields and placeholder images
UPDATE products SET
  base_price = price,
  bulk_pricing = jsonb_build_array(
    jsonb_build_object('min', 1, 'max', 5, 'price', price),
    jsonb_build_object('min', 6, 'max', 20, 'price', ROUND(price * 0.9375)),
    jsonb_build_object('min', 21, 'max', null, 'price', ROUND(price * 0.8523))
  ),
  moq = CASE WHEN category = 'spare-part' THEN 5 ELSE 1 END,
  supplier_id = CASE
    WHEN brand = 'Grand Forest' THEN 2
    WHEN brand = 'Nexus' THEN 3
    WHEN brand = 'AQNQ' THEN 4
    ELSE 1
  END,
  image_url = CASE id
    WHEN 1 THEN 'https://via.placeholder.com/300?text=Laguna+RO'
    WHEN 2 THEN 'https://via.placeholder.com/300?text=Organic+RO'
    WHEN 3 THEN 'https://via.placeholder.com/300?text=Neptune+RO'
    WHEN 4 THEN 'https://via.placeholder.com/300?text=Rio+RO'
    WHEN 5 THEN 'https://via.placeholder.com/300?text=25+LPH+RO'
    WHEN 6 THEN 'https://via.placeholder.com/300?text=50+LPH+RO'
    WHEN 7 THEN 'https://via.placeholder.com/300?text=100+LPH+RO'
    WHEN 8 THEN 'https://via.placeholder.com/300?text=250+LPH+RO'
    WHEN 9 THEN 'https://via.placeholder.com/300?text=500+LPH+RO'
    WHEN 10 THEN 'https://via.placeholder.com/300?text=1000+LPH+RO'
    WHEN 11 THEN 'https://via.placeholder.com/300?text=GF-100+Pump'
    WHEN 12 THEN 'https://via.placeholder.com/300?text=GF-75'
    WHEN 13 THEN 'https://via.placeholder.com/300?text=Nexus-100'
    WHEN 14 THEN 'https://via.placeholder.com/300?text=AQNQ-100'
    ELSE image_url
  END,
  name = CASE id
    WHEN 5 THEN '25 LPH RO Plant'
    WHEN 6 THEN '50 LPH RO Plant'
    WHEN 7 THEN '100 LPH RO Plant'
    WHEN 8 THEN '250 LPH RO Plant'
    WHEN 9 THEN '500 LPH RO Plant'
    WHEN 10 THEN '1000 LPH RO Plant'
    WHEN 11 THEN 'Grand Forest-100 Pump'
    WHEN 12 THEN 'Grand Forest-75'
    ELSE name
  END
WHERE id <= 14;

-- Remove obsolete pump category constraint if present
ALTER TABLE products DROP CONSTRAINT IF EXISTS products_category_check;
ALTER TABLE products ADD CONSTRAINT products_category_check
  CHECK (category IN ('domestic-ro', 'commercial-ro', 'spare-part'));

DELETE FROM products WHERE id = 15;
