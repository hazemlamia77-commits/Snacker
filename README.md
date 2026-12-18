# Snacker — By Hôtel CH

A polished, interactive restaurant concept for **Snacker By Hôtel CH** in Batna, built from the supplied logo and menu photographs.

## What is included

- Responsive public website with Arabic (RTL), French, English and Turkish.
- Brand palette derived from the logo: burgundy, royal blue, gold and cream.
- Animated hero, a lightweight Three.js golden arch, scroll reveals and interactive cards.
- Searchable/filterable menu transcribed from the supplied images, with prices in DZD, favourites and dish detail modals.
- Table reservation form with validation, time slots, guest stepper, confirmation reference and local persistence.
- Demo CRM at `#crm` with overview metrics, reservations, customers and phone numbers, sales, inventory, menu visibility controls, account performance, settings and CSV export.
- New public reservations are added to the same local demo CRM reservation list.

## Run

```bash
npm install
npm run dev -- --host 0.0.0.0
```

Open the Vite URL shown in the terminal. For a production build:

```bash
npm run build
npm run preview -- --host 0.0.0.0
```

## Demo CRM access

- **Username:** `admin`
- **Password:** `snacker2026`

The login is intentionally a **front-end demonstration**, not production authentication. All records are fictional and are stored in `localStorage` on the current browser; the CRM session uses `sessionStorage`. Use **Settings → Reset demo data** to restore the sample records. Before a real launch, replace the demo login with server-side authentication, hashed passwords, role-based permissions and a secured database. Do not enter real customer or payment data into this demo.

## Notes

- Contact details and location shown in the interface were confirmed from the public Instagram bio supplied by the user: Hôtel Chaker, Batna; `0550584862` and `0559110182`.
- Opening hours are presented as demo information and should be confirmed with the restaurant.
- The menu contains 99 priced entries transcribed from the three attached photographs, including the six mezze choices and the optional +100 DA dessert toppings. Availability and prices should still be confirmed with the team.
- The menu now has **99 separate, optimized item images** in `public/images/menu/<item-id>.jpg`; cards, featured items, detail modals and CRM menu views all use the same per-item image helper instead of a repeated category fallback. Generated concept artwork and stock-search candidates are used. See [IMAGE_CREDITS.md](IMAGE_CREDITS.md) for the 11 individually verified replacements and the explicit verification limits for the older placeholder images.
- All photography is **illustrative concept imagery**, not documentation of Snacker’s actual dishes, portion sizes, ingredients or dining room. Stock photographs may not exactly match the named recipe or presentation. This caveat is also visible in the interface in all four languages. Replace the images with restaurant-owned or individually license-verified full-resolution photography before a commercial launch; the credits file is not a complete production clearance for all 99 images. The logo and arch artwork come from the user-supplied identity.
- Original reference uploads are kept locally in the ignored `reference/` directory; they are not runtime assets. DM Sans, Playfair Display, Cairo and Noto Naskh Arabic are bundled locally through Fontsource, so Arabic and RTL text do not depend on fonts installed on the visitor's device.
