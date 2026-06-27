# Aquamedi RO Water Purifier — E-Commerce Store

Production-ready Next.js 14 e-commerce website for **Aquamedi** — Pure Water at Every Doorstep.

## Tech Stack

- **Next.js 14** (Pages Router) + **Tailwind CSS** + **Framer Motion**
- **Zustand** — cart state with persistence
- **Supabase** — PostgreSQL database (free tier)
- **Razorpay** — Indian payment gateway
- **SheetJS (xlsx)** — Excel export for admin orders

## Quick Start (5 minutes)

### 1. Install dependencies

```bash
npm install
```

### 2. Environment variables

Copy `.env.example` to `.env.local` and fill in:

```bash
cp .env.example .env.local
```

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon public key |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Razorpay key (public) |
| `RAZORPAY_KEY_SECRET` | Razorpay secret (server only) |
| `NEXT_PUBLIC_ADMIN_PASSWORD` | Admin login password (default: `aquamedi@admin123`) |
| `NEXT_PUBLIC_SITE_URL` | Site URL e.g. `http://localhost:3000` |

### 3. Supabase setup

1. Create a free project at [supabase.com](https://supabase.com)
2. Open SQL Editor → run `migrations/supabase_schema.sql`
3. Add URL + anon key to `.env.local`

> Without Supabase, the store works with local product data and demo orders.

### 4. Run dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — 3D hero, categories, featured products |
| `/shop?cat=domestic-ro` | Product listing with filters |
| `/product/[id]` | Product detail + 360° drag viewer |
| `/cart` | Full cart with coupon codes |
| `/checkout` | 2-step checkout (COD + Razorpay) |
| `/order-confirmed` | Animated success page |
| `/admin` | Password-protected admin login |
| `/admin/dashboard` | Analytics, orders, products management |

## Coupon Codes

- `AQUA10` — 10% off
- `PURE15` — 15% off
- `FIRST5` — 5% off

## Admin Access

- URL: `/admin`
- Default password: `aquamedi@admin123`
- Change via `NEXT_PUBLIC_ADMIN_PASSWORD` in `.env.local`

## Deploy to Vercel

1. Push to GitHub
2. Import project on [vercel.com](https://vercel.com)
3. Add all environment variables
4. Deploy

## Folder Structure

```
├── config/          # Supabase, Razorpay, MongoDB placeholders
├── components/      # Navbar, Footer, ProductCard, CartDrawer
├── pages/           # All routes + API
├── store/           # Zustand cart store
├── lib/             # Products data + orders helpers
├── utils/           # formatPrice, Excel export
├── migrations/      # Supabase SQL + seed data
├── styles/          # Global CSS (glassmorphism, neon, 3D)
└── public/images/   # Placeholder SVG
```

## Brand Contact

- **Phone:** +91 9534813159 / +91 9801613843
- **Email:** info@aquamedi.in
- **Address:** 4B Patlipura Colony, Patna, Near Ruban Hospital
- **Website:** [aquamedi.co.in](https://www.aquamedi.co.in/)
