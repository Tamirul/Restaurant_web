# ROADMAP — Restaurant Website (built from the user's 50 answers)

Prepared: 13 December 2026. Status: AWAITING USER APPROVAL. After approval,
Muse builds autonomously session after session, parallel where possible,
without small questions. Stop only for genuine blockers / irreversible
choices / missing credentials only the user has.

## 1. Identity (Muse-invented, per Q5/Q10/Q41)
- Name: **Saffron & Smoke** — Multi-Cuisine Restaurant, Dhaka, Bangladesh
  (address city user-provided for this website, Q27).
- Tagline: "Every cuisine. Every hour." (24 hours open, Q28)
- Logo: Muse designs it — flame + saffron petal mark, wordmark, favicon,
  light/dark variants, masters kept full-size.
- Colours (Muse chooses, Q10): warm cream background, deep charcoal text,
  saffron-orange primary, chili-red accent, herb-green success/labels.
  Dark theme: charcoal-brown background, same accents brightened.
- Style: modern clean (Q9), desktop-first (Q40) but fully responsive,
  animations + parallax (Q38), light + dark toggle (Q39).

## 2. Target numbers (exact — verify against these)
- Menu items: **150+** (target 156 = 12 categories × 13 items) (Q13)
- Menu categories: **12** (Muse decides, Q14): Starters, Soups,
  Bengali Classics, Biryani & Rice, Chinese, Thai, Indian & Tandoor,
  Fast Food, Pizza & Pasta, Seafood, Desserts, Drinks & Shakes
- Pages/views: **33 total**
  - Public (18): Home, Menu, Dish Detail, Daily Special & Combos,
    Cart, Checkout, Order Tracking, Table Booking, Gallery, Reviews,
    News, News Detail, About, Branches, Branch Detail, Contact, FAQ,
    Gift Cards
  - Account (5): Login, Signup, My Account, My Orders, Loyalty Points
  - Admin (10): Dashboard, Orders, Menu Manager, Categories, Bookings,
    Reviews Moderation, News Manager, Offers Manager, Customers,
    Reports (analytics + sales, Q44)
- Branches: multiple (Q36) — branch list + per-branch page, hours, map,
  contact; branch selector in checkout/booking.
- Languages: **2** — English + Bengali with toggle on every page (Q11/Q12).
  All UI strings, menu names/descriptions, and content in both languages.
- Currencies: **2** — BDT ৳ + USD $ with toggle/conversion (Q37).
- Opening hours: 24 hours (Q28). Social: Facebook + Instagram (Q29).
- Customers: everyone (Q6); prices: mix of all levels (Q7) — budget,
  mid, and premium items in every category.

## 3. Access rule (Q20/Q20b — non-negotiable)
Everyone can visit and browse everything without an account. An account
(login/signup) is required only for actions: placing an order, table
booking, writing a review, loyalty points, gift-card purchase/redemption,
newsletter offers management. Browsing, menu, gallery, news, FAQ, branches
never sit behind a login wall.

## 4. Features (from answers)
- Ordering: full cart + checkout (Q16); delivery + pickup (Q18);
  delivery fee, minimum order, promo/combo application, order notes,
  order tracking with status steps.
- Payment: all methods (Q17) — cash on delivery, mobile banking
  (bKash/Nagad), card. HONEST LIMIT: real money movement needs the
  user's merchant/gateway accounts and credentials, which only the user
  can provide. Build ships with complete payment UI + order flow;
  live gateway connection is a named later step when credentials exist.
  Never fake a successful real payment.
- Table booking: date / time / guests + branch + occasion notes (Q19),
  confirmation screen, booking visible in account + admin.
- Daily special / combo deals (Q22): rotating daily special, combo
  bundles with savings shown, countdown where honest.
- Reviews + ratings (Q23): star ratings per dish and restaurant,
  write-a-review (account action), admin moderation.
- Gallery page (Q24), News/announcements (Q25) with detail pages.
- Contact: all options (Q26) — form, phone, email, WhatsApp button,
  map + address (Q27).
- Newsletter + offers by email (Q30): signup in footer + offers page,
  subscriber list in admin.
- Menu search/filter: every filter possible (Q31) — text search,
  category, price range, veg/non-veg, spicy level, halal, cuisine,
  rating, popularity, newest, offers-only, sort by price/rating/name.
- Labels: veg / spicy / halal on every dish (Q32).
- Loyalty points (Q33): earn on orders, balance + history in account,
  redeem at checkout, admin adjustment.
- Gift cards (Q34): buy, balance check, redeem at checkout.
- FAQ page (Q35). Full SEO setup (Q43): titles/meta per page in both
  languages, Open Graph, sitemap, robots, structured data
  (Restaurant/Menu/Offer schema), semantic HTML, fast images.
- Analytics + sales reports (Q44): admin reports (orders, revenue,
  top dishes, branch performance) + analytics integration points
  (IDs added when the user provides them; no fake numbers).

## 5. Content & assets (Q15/Q41/Q42)
- Muse writes all content (Q42) in English + Bengali.
- Food images: mix of AI-generated + stock (Q15). Every image visually
  checked; reject wrong dish/style/text artefacts; masters archived
  full-size, optimised copies for the site. 156 dishes need imagery —
  category-hero AI images + per-dish images in batches within tool
  limits, parallel sessions, isolated folders, exact disk counts.
  429 rate limit = stop generation that attempt, do code/content work.
- Logo + favicon designed by Muse; brand colours/type locked in a
  style guide section of the codebase.

## 6. Build waves (autonomous after approval)
- Wave 0 — Foundation: project scaffold, design system (colours, type,
  spacing, components), EN/BN toggle, light/dark toggle, BDT/USD toggle,
  header/footer/nav, logo. Screenshot home shell desktop + mobile.
- Wave 1 — Public pages: Home, About, Branches + detail, Gallery,
  News + detail, Contact, FAQ. All content both languages.
- Wave 2 — Menu engine: 156-item dataset (name EN/BN, description,
  price BDT/USD, category, labels, rating), Menu page with every
  filter, Dish Detail, Daily Special & Combos.
- Wave 3 — Commerce: Cart, Checkout (delivery/pickup, payment UI),
  Order Tracking, Table Booking, Gift Cards, Loyalty.
- Wave 4 — Accounts + Admin: Login/Signup, My Account/Orders/Loyalty;
  full Admin panel (10 sections) with menu/order/booking/review/news/
  offers/customer management + analytics & sales reports.
- Wave 5 — Polish: animations + parallax pass, SEO pass, performance
  pass (image optimisation, lazy load), accessibility pass (keyboard,
  focus, contrast, labels), error/empty states, 404 page.
- Wave 6 — Proof & delivery: screenshot EVERY page (desktop + mobile,
  light + dark, EN + BN spot checks), fix overlaps/dead buttons,
  click-through test of cart/checkout/booking/account/admin flows,
  honest tested vs not-tested report.

Parallel sessions inside waves: assets (images) ∥ code ∥ content (BN
translation) ∥ audit. Immediate continuation between sessions; no
scheduled timers. Progress = exact counts from disk on request.

## 7. Quality gates (non-negotiable)
- Screenshot-proof before claiming done; every button works (locked
  features greyed with reason + working alternative, never dead).
- No overlap/clutter; labels never over faces/food focal points.
- Smooth eased animations; parallax must not break layout or speed.
- ANIMATION/EFFECTS MAXIMISED (user instruction, 13 Dec 2026): animated
  hero (layered parallax, floating ingredients/steam, Ken Burns food
  imagery), scroll-reveal on every section, staggered card entrances,
  hover lift/zoom/shine on dishes, animated counters, marquee offers
  ticker, page transitions, cart fly-to-cart animation, button ripple/
  magnetic hover, cursor glow on desktop, skeleton loaders, animated
  daily-special countdown, review carousel auto-slide, gallery lightbox
  transitions, admin chart animations, toast animations, smooth
  EN/BN + light/dark transitions. Guardrails: 60fps feel, respect
  prefers-reduced-motion, no overlap/clutter, mobile performance
  budget — effects scale down gracefully on weak devices, never break
  layout or block ordering.
- No placeholders passed off as real; demo data labelled honestly
  where it is demo (e.g. payment gateway, analytics IDs).
- Desktop-first design, verified responsive down to small phones.

## 8. Delivery & hosting (Q45/Q46/Q46b/Q48)
- Free hosting first (Q45); delivery = ZIP attachment + live link
  both (Q46). ZIP extracts into one fresh folder; README with exact
  open/run instructions matching the actual build; package verified
  by unzipping and opening the extracted copy.
- GitHub maintained alongside (Q46b): repository with code pushed per
  wave, README, issues for known limits/next steps. Requires the
  user to finish GitHub App repository selection (authorisation done
  13 Dec 2026; repo access not yet verified).
- Maintenance: user maintains it themselves for now (Q48) — so code
  must be clean, documented, and easy to edit; admin panel must cover
  day-to-day changes (menu, prices, offers, news) without code.
- Quality first, take time (Q47). Priority: everything, no compromise
  (Q49) — design, ordering, and speed all gated in Wave 6.

## 8b. Maximisation instructions (user, 13 Dec 2026)
- SECURITY MAXIMISED: hashed passwords (never plain text), secure
  sessions, CSRF protection, XSS escaping everywhere, SQL-injection-safe
  data layer, input validation on every form, rate limiting on
  login/checkout/booking, admin route protection + role checks, secure
  headers (CSP, HSTS where hosting allows), no secrets in code or
  GitHub, dependency audit, payment data never stored on our server
  (gateway-hosted only), privacy-respecting analytics, backup/export
  of orders + menu data from admin.
- QUALITY MAXIMISED + BEST UI POSSIBLE: award-level modern-clean UI,
  pixel-checked spacing/type hierarchy, every screen screenshot-proofed
  desktop + mobile, light + dark, EN + BN; zero dead buttons, zero
  overlap; full click-through testing of ordering/booking/account/
  admin; accessibility (keyboard, focus, contrast, ARIA labels);
  performance budget enforced despite maximised animation.
- TIME DOES NOT MATTER: take the time needed. Quality gates are not
  rushed or skipped for speed. Waves finish when verified, not when
  a clock says so.

## 9. Known limits stated up front
- Real payments, real email sending, and real analytics need the
  user's own accounts/credentials; UI + flows built ready to connect.
- Free hosting may limit backend features (accounts/orders database);
  if so, ship the strongest honest version free hosting allows and
  name exactly what a paid backend would unlock. Nothing silently
  dropped.

## 10. GitHub every major session (user, 13 Dec 2026)
After every major build session/wave: commit + push code to GitHub,
update README with exact progress counts, open/update issues for known
limits and next steps, tag releases at delivery milestones. No secrets
ever committed. Parent agent owns GitHub pushes; build sessions report
changed files + counts for the commit.
