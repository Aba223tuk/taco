# Cafe On The Hill — Website

A warm, mobile-first website for **Cafe On The Hill**, the Italian cafe and
restaurant on Avenue U in Gravesend, Brooklyn.

**153 Avenue U, Brooklyn, NY 11223 · (718) 266-0107**

## Features

- **Espresso-bar palette** — espresso brown, crema, terracotta and gold, with a
  Fraunces/Inter type pairing that reads as an old-neighborhood Italian cafe
  rather than a generic restaurant template
- **Mobile-first** — built for phones, with tablet and desktop layouts at 640px
  and 920px; slide-down mobile nav and a persistent floating "Call" button that
  disappears on desktop
- **Tabbed menu** — Cafe Bar, In the Bread, Soup & Salad, Pasta and On a Dish,
  with full `tablist` semantics and arrow-key navigation
- **Live hours table** — today's row highlights itself in the browser's local time
- **Embedded map** and one-tap directions to the Avenue U storefront
- **Motion that behaves** — scroll reveals, drifting steam in the hero, and a
  specials ticker, all disabled under `prefers-reduced-motion`
- **SEO/local search** — `CafeOrCoffeeShop` JSON-LD with address, phone, hours
  and cuisine so the listing can be picked up by search engines

## Structure

```
index.html                      — single-page site
css/styles.css                  — mobile-first stylesheet
js/main.js                      — nav, tabs, reveals, hours (no dependencies)
.github/workflows/deploy-pages.yml — GitHub Pages deploy on push to main
```

No build step — open `index.html` in a browser, or serve the folder statically:

```sh
python3 -m http.server 8000
```

## Content sourcing & what the owner should verify

The business details and menu items were assembled from public listings
(Yelp, Tripadvisor, Grubhub/Seamless, MenuPages, NetWaiter, Nextdoor). Before
this goes live, the owner should confirm:

- **Hours.** Public listings disagree. Tripadvisor shows late-night hours
  (6:00 AM–1:00 AM Sun–Thu, to 4:00 AM Fri–Sat); other directories show
  11:00 AM–9:15 PM daily. The site currently uses the conservative
  **11:00 AM–9:15 PM daily** and tells visitors to call to confirm. Update
  `#hoursTable` in `index.html` and the `openingHours` field in the JSON-LD
  block together.
- **Prices.** The listed prices come from delivery-platform menus and are shown
  as a selection, not the full board. Items without a confirmed public price
  (coffee, soup, pastry) show "Market" rather than an invented number.
- **Delivery radius** and which delivery platforms the cafe wants linked. The
  site currently routes all ordering through the phone number instead of
  linking a third-party platform.
- **Photography.** The design is deliberately typographic so it looks finished
  without stock imagery. Real photos of the espresso bar, the panini press and
  the dining room would lift it considerably.

## Deploying

Pushing to `main` publishes the site to GitHub Pages via the included workflow
(Pages is enabled automatically on the first run). No other configuration needed.
