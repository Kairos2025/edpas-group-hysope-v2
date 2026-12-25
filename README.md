# HYSOPE — Groupe congolais, produits et services (v2.0)

Upgraded standalone React + Vite + TypeScript + Tailwind CSS v4 rebuild of `https://edpas-group-hysope.lovable.app`, with all 11 original `.webp` images bundled locally and zero Lovable lock-in.

## What's New in v2.0

- **Zero external platform lock-in**: All product and editorial images live in `public/images/` and all `/__l5e/*` tracking/asset dependencies have been removed.
- **Real Hero & Product Showcase**: The homepage now showcases `hero-gamme.webp`, a signature marquee banner, key metrics, and a 4-product interactive grid with quick Add-to-Cart.
- **Interactive WhatsApp Cart Drawer**: Multi-product cart persisted in `localStorage` with format selection, quantity controls, Kinshasa delivery zone input, and one-click structured WhatsApp order dispatch to `+243 994 058 720`.
- **Bilingual FR / EN Toggle**: Switch seamlessly between French (default) and English from the top navbar.
- **Upgraded Product Catalog & Detail Pages**: Category filters (`Boissons`, `Cuisine`, `Infusions`), gallery image switcher, format/quantity selector, polished copy (all `[Texte provisoire]` placeholders replaced), tasting notes, and related products.
- **Interactive B2B Quote Request Form**: On `/services`, companies can request a structured quote for Sous-traitance or Fournitures directly via WhatsApp.
- **FAQ Accordion & Contact Cards**: Added on `/contact` alongside testimonials and trusted partners.
- **Floating WhatsApp Quick-Action Button**.
- **Deployment Ready**: Includes `vercel.json`, `netlify.toml`, and `public/robots.txt`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy

- **Vercel**: Run `npx vercel --prod` (uses `vercel.json` automatically for SPA routing & image caching).
- **Netlify**: Connect the repo or drag-and-drop `dist/` (uses `netlify.toml` automatically).
- **Cloudflare Pages**: Build command `npm run build`, output directory `dist`.
