# SmartPrice India

Clean, responsive price comparison preview built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS** (Stage 1 & Stage 2).

## Features
- **Stage 1 Homepage (`/`)**: Hero search bar, local photo upload dropzone, 6 browse categories, 8 trending exact-variant deals, recently searched cards, and quick-access links to every page.
- **Stage 2 Search & Filters (`/search`)**: Category, brand, and availability filters, sort options, exact-variant cards, and **Results / Loading / No Results / Error** states.
- **Exact-Variant Comparison (`/compare/[variantId]`)**: Never merges distinct variants; sorts in-stock offers ascending and places out-of-stock offers last; green badge reserved strictly for the cheapest in-stock offer; 90-day sample price history chart; local demo price alerts and wishlist.
- **Retailer Adapter Architecture (`src/lib/adapters/`)**: Dedicated mock adapters for **Amazon India**, **Flipkart**, **Myntra**, **Meesho**, and **AJIO** that query only retailers plausibly carrying each product. No scraping, no secrets, and **Visit Store** stays disabled until an approved affiliate URL exists.
- **Image Search Preview (`/image-search`)**: Local browser-only preview (JPG/PNG/WebP) with clearly marked **Mock result** matches.
- **Local Demo Auth (`/login`, `/register`)**: Client-side salted SHA-256 demo authentication stored in `localStorage` (not a production backend).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts
- `npm run dev` — start local dev server
- `npm run build` — production build
- `npm run start` — run production server
- `npm run typecheck` — TypeScript check (`tsc --noEmit`)
- `npm run test` — run Vitest unit tests

> **Note:** All prices shown are clearly labeled **Sample price** data for preview purposes.
