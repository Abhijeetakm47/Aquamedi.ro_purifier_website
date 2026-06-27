# Aquamedi — Folder Structure

```
aquamedi/
├── .env.local
├── next.config.js
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── postcss.config.mjs
├── supabase/
│   └── schema.sql
├── public/
│   └── placeholder-product.svg
└── src/
    ├── middleware.ts
    ├── app/
    │   ├── layout.tsx
    │   ├── page.tsx
    │   ├── globals.css
    │   ├── sitemap.ts
    │   ├── robots.ts
    │   ├── about/page.tsx
    │   ├── cart/page.tsx
    │   ├── contact/page.tsx
    │   ├── checkout/page.tsx
    │   ├── products/
    │   │   ├── page.tsx
    │   │   └── [slug]/page.tsx
    │   ├── categories/
    │   │   ├── page.tsx
    │   │   └── [slug]/page.tsx
    │   ├── (auth)/login/
    │   │   ├── page.tsx
    │   │   └── LoginForm.tsx
    │   ├── account/
    │   │   ├── page.tsx
    │   │   └── orders/page.tsx
    │   ├── admin/orders/page.tsx
    │   └── api/
    │       ├── create-order/route.ts
    │       ├── verify-payment/route.ts
    │       ├── razorpay-webhook/route.ts
    │       └── notify-admin/route.ts
    ├── components/
    │   ├── 3d/HeroScene.tsx
    │   ├── checkout/RazorpayButton.tsx
    │   ├── home/
    │   │   ├── Hero.tsx
    │   │   ├── TrustBadges.tsx
    │   │   ├── CategoriesGrid.tsx
    │   │   ├── FeaturedProducts.tsx
    │   │   └── Testimonials.tsx
    │   ├── layout/
    │   │   ├── Navbar.tsx
    │   │   └── Footer.tsx
    │   └── products/ProductCard3D.tsx
    ├── emails/
    │   ├── OrderAdminEmail.tsx
    │   └── OrderConfirmEmail.tsx
    ├── hooks/use3DTilt.ts
    ├── lib/
    │   ├── utils.ts
    │   └── supabase/
    │       ├── client.ts
    │       ├── server.ts
    │       └── middleware.ts
    ├── store/
    │   ├── cartStore.ts
    │   └── wishlistStore.ts
    └── types/
        ├── database.ts
        └── razorpay.d.ts
```
