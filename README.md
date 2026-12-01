# Kingsman Communications

Responsive PHP 8.2-compatible storefront for phones, computers, accessories and device support. The original Kingsman visual language is retained: dark surfaces, red accents, motion, and the existing video assets.

## Run locally

For the current static preview, open `index.html`. For WAMP/PHP hosting, use `index.php`; the project also includes `api/health.php` and `api/order-intent.php` adapters. The site works without a backend using the catalogue in `js/products.js`; the cart is persisted in browser local storage.

## Database setup

The Supabase migration and seed files are in `supabase/`. Create a dedicated Supabase project, run the migration, then run the seed. Copy `js/supabase-config.example.js` to `js/supabase-config.js` and fill in the project URL and publishable key. Keep credentials out of GitHub. Never expose a service-role key in the browser.

## Audit summary

- Added a real `index.html` entry point for GitHub Pages.
- Replaced dead modal navigation with responsive category filters and a searchable product catalogue.
- Added missing merchandise for smartphones, computers, audio, wearables, charging, stylus and accessories.
- Added cart state, contact/support actions and mobile navigation.
- Removed fixed 900px media, 700px textarea, duplicate Bootstrap versions and placeholder Watch/Charging sections from the primary experience.
- Added a database model for inventory, orders, order items, service requests and moderated reviews with RLS policies.
- Added individual product detail pages, login/register screens, FAQ/review screen, admin dashboard shell, light/dark mode and an on-site Kingsman guide widget.
- Added guest one-time checkout with email, phone and delivery address collection, order references, order tracking pages and authenticated account order history.
- Restored category icons to the navigation and added local product photography for headphones, Apple Watch, USB-C charger and power bank cards. The new product photos were sourced from [T3](https://www.t3.com/news/best-smartwatch), [Sitecom](https://www.sitecom.com/100w-gan-power-delivery-wall-charger/ch-1113/) and [Bettmer](https://www.bettmer.de/XD-COLLECTION-Pocket-Powerbank-High-Density-10-000-mAh-schwarz.html).

Before launch: configure a dedicated database URL and email provider, connect Supabase Auth and the product/order loader, wire payment verification and outbound order emails, validate prices/stock, compress large video assets, connect the AI widget to a server-side model endpoint, and run an accessibility/performance pass with real device testing. GitHub Pages can host the static fallback but cannot execute PHP.
