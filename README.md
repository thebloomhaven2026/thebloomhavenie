# The Bloom Haven — Phase 1

A fresh Next.js starter for The Bloom Haven botanical online shop.

## Business decisions
- Initial service area: Limerick, Ireland
- Fulfilment: local delivery and collection (checkout rules are not implemented yet)
- Currency: EUR
- Planned payment methods: cards, Apple Pay and Google Pay through Stripe
- Admin: one owner account
- Storefront language: English

## Stack
- Next.js App Router + React + TypeScript
- Tailwind CSS v4 (base setup; bespoke visual system is in `src/app/globals.css`)
- Lucide icons
- Planned for later phases: Supabase, Stripe, Resend, Vercel

## Run locally
1. Install Node.js 20.9 or newer.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open http://localhost:3000.

## Current scope
Phase 1 includes project structure, responsive storefront homepage, reusable header and product-card components, initial brand styling, and a placeholder product collection. Product prices are deliberately placeholders; no checkout, live stock, payment, authentication, admin dashboard, delivery fee calculation, or database connection is active yet.

## Brand assets
The logo supplied for The Bloom Haven has been placed at `public/logo/brand-logo.png`. It was rendered from the supplied one-page PDF. The homepage wordmark is currently typeset text to keep the header crisp and responsive; replace it with the approved logo lockup where the exact logo is needed.

## Environment
Copy `.env.example` to `.env.local` when the Supabase/Stripe integration phases begin. Never commit real secrets.

## Next steps
1. Review homepage layout and replace demo photography with original product photography.
2. Confirm initial product range and prices.
3. Add Supabase schema and product catalogue.
4. Add secure cart and Stripe checkout, including webhook verification.
5. Add single-owner admin access with role checks and database policies.
6. Configure Limerick delivery and collection rules.
