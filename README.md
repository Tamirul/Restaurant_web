# Saffron & Smoke — Multi-Cuisine Restaurant Website

Every cuisine. Every hour. A 24-hour multi-cuisine restaurant website for
Dhaka, Bangladesh: 156 dishes in 12 categories, 33 views, English/Bengali
toggle, light/dark toggle, BDT/USD toggle, cart + checkout, table booking,
daily specials & combos, reviews, gallery, news, FAQ, gift cards, loyalty
points, newsletter, full admin panel, SEO files.

## Open / run it (exact instructions)

Option A — just open the file:
1. Unzip `saffron-and-smoke-delivery.zip`.
2. Open the extracted `saffron-and-smoke` folder.
3. Double-click `index.html`. The site runs in your browser.
   (Accounts/cart use browser localStorage; password hashing needs a
   secure context — if signup fails from `file://`, use Option B.)

Option B — local server (recommended, everything works):
```bash
cd saffron-and-smoke
python3 -m http.server 8741
```
Then open http://localhost:8741 in your browser.
Any static free host (GitHub Pages, Netlify, Cloudflare Pages, Vercel)
also works: upload this whole folder as-is, no build step.

## Demo accounts & honest limits
- Demo admin: `admin@saffronandsmoke.example` / `admin123`
  (change/remove before any real launch — this is a static demo).
- Payments are UI-only demo: no real money moves. Live bKash/Nagad/card
  needs merchant gateway accounts; connect them in `js/app.js`
  (`afterCheckout`) when credentials exist.
- Accounts, orders, bookings, reviews, gift cards and admin edits are
  stored in the visitor's browser localStorage (static-first build for
  free hosting). A real multi-user launch needs a backend database +
  server auth; the UI/flows are built ready for that.
- Admin dashboard/reports include clearly-labelled demo orders until
  real orders exist. Analytics IDs are not connected (add your own).
- Passwords are SHA-256 hashed with per-user salt (crypto.subtle),
  forms are validated, all user text is HTML-escaped, login attempts
  are rate-limited locally. No secrets are stored in the code except
  the labelled demo admin above.

## Promo codes (demo)
`SAFFRON10` (10%), `COMBO15` (15%), `WELCOME20` (20%).
Admins can create more in Admin → Offers Manager.

## Structure
- `index.html` — shell, SEO meta, schema.org Restaurant data
- `css/style.css` — design system, animations, responsive, dark theme
- `js/data-menu.js` — 12 categories, 156 dishes (EN/BN)
- `js/data-content.js` — branches, news, reviews, FAQ, gallery, combos, chefs
- `js/app.js` — router (33 views), cart/checkout, booking, accounts,
  loyalty, gift cards, admin panel, i18n/theme/currency toggles
- `assets/` — optimised hero + 12 category food photos (JPG) and favicon;
  `assets/masters/` keeps the full-size master images. The logo is a
  typographic wordmark in `index.html` / `css/style.css` (`.wordmark`)
- `sitemap.xml`, `robots.txt`, `manifest.webmanifest` — SEO/PWA basics
- `screenshots/` — screenshot-proof captures from the build

## Editing (owner maintains)
- Menu/prices: Admin → Menu Manager, or edit `js/data-menu.js`.
- News/offers: Admin → News Manager / Offers Manager.
- Colours/fonts: CSS variables at the top of `css/style.css`.
- Branch details, FAQ, reviews: `js/data-content.js`.
