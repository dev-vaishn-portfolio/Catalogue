# KATALOG — Dynamic Multi-Category Catalog

A premium, production-grade multi-category product catalog built with **Next.js 14**, **React 18**, **TypeScript**, and **Tailwind CSS**.

## ✨ Features

- **Dynamic Category Sections** — Cars, Bikes, Phones, Computers — each with color-coded identity
- **Item Detail Pages** — Fully dynamic spec rendering from `itemprops[]` array — works for any category
- **Live Search** — Instant search across names, categories, and specs with dropdown results
- **Static Generation** — All pages are statically generated at build time (SSG) via `generateStaticParams`
- **Responsive Design** — Mobile, tablet, desktop with fluid grid layouts
- **Smooth Animations** — Staggered fade-up reveals, hover transitions, marquee ticker
- **TypeScript** — Fully typed data models, components, and utilities
- **Next.js App Router** — File-based routing, layouts, metadata API
- **Image Optimization** — Next.js `<Image>` component with lazy loading

## 🗂️ Project Structure

```
katalog/
├── app/
│   ├── layout.tsx              # Root layout + metadata
│   ├── page.tsx                # Home page (all categories)
│   ├── globals.css             # Global styles + Tailwind
│   ├── not-found.tsx           # 404 page
│   ├── category/
│   │   └── [category]/
│   │       └── page.tsx        # Category filter page
│   └── item/
│       └── [slug]/
│           └── page.tsx        # Item detail page
├── components/
│   ├── Navbar.tsx              # Sticky nav with mobile menu
│   ├── ItemCard.tsx            # Reusable product card
│   ├── CategorySection.tsx     # Category group with grid
│   └── SearchBar.tsx           # Live search with dropdown
├── lib/
│   ├── data.ts                 # All catalog data
│   └── utils.ts                # Helper functions
├── types/
│   └── index.ts                # TypeScript interfaces
├── tailwind.config.ts          # Theme + animations
└── next.config.ts              # Image domains config
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## 🏗️ Build & Deploy

```bash
# Production build
npm run build

# Start production server
npm start
```

### Deploy to Vercel (Recommended)
1. Push to GitHub
2. Import repo at [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects Next.js — click Deploy

### Deploy to Netlify
1. Push to GitHub
2. Import at [app.netlify.com](https://app.netlify.com)
3. Build command: `npm run build`
4. Publish directory: `.next`

## 🧠 Technical Decisions

| Decision | Why |
|---|---|
| Next.js App Router | Modern, file-based routing with Server Components |
| Static Generation | `generateStaticParams` pre-renders all item pages at build time — zero runtime latency |
| TypeScript | Type-safe data models prevent runtime errors |
| Tailwind CSS | Utility-first, design token-driven, zero CSS file bloat |
| Dynamic `itemprops` rendering | The detail page iterates `itemprops[]` generically — adding new categories requires zero component changes |

## 📦 Stack

- **Framework**: Next.js 14 (App Router)
- **UI Library**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3
- **Fonts**: Bebas Neue, Outfit, Space Mono (Google Fonts)
- **Deployment**: Vercel / Netlify ready
