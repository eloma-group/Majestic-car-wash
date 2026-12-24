# Majestic1 Carwash — React + TypeScript

Exact React/TS port of `Majestic 1 Website - Design B (3).html` (homepage), plus a dedicated page for every sidebar menu tab.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
```

- **Homepage** (`/`) — `src/pages/Home.tsx`; pixel-identical to the original HTML (CSS copied verbatim into `src/styles/site.css`).
- **Pages** — `/about /packages /prices /compare /ceramic /reviews /our-work /locations /blog /blog/:slug /faq` (`src/pages/`), styles in `src/styles/pages.css`.
- **Real links / WhatsApp number** — edit `LINKS` in `src/data/site.ts` (still placeholders, as in the original).
- **Assets** — `public/assets/orig/` = images/videos/fonts extracted from the original HTML; `public/assets/web/` = Unsplash photos (see `CREDITS.md`).
- **Hosting** — `public/.htaccess` (Apache/cPanel/Hostinger) and `public/web.config` (IIS/Azure/Plesk) send every route to `index.html`, so refresh and direct links never 404. Both are copied into `dist/` on build — upload the contents of `dist/` to the web root.
- `scripts/extract.mjs` re-extracts embedded assets from `_src/original.html`.
- `_src/research.md` — content research from majestic1carwash.com & Gtechniq used for the inner pages.
