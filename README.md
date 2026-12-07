# Sri Balaji Cards — static website

A bilingual, responsive showcase website for Sri Balaji Cards, an invitation-card and printing business established in 1994 in Gowliguda, Hyderabad. The page uses a warm ivory foundation with burgundy and gold accents and requires no build process or server.

## Technology

- HTML5, CSS3 and Vanilla JavaScript only
- Local, original SVG sample illustrations
- Classic deferred scripts (no modules or local JSON fetches)
- Works by opening `index.html` directly in a modern browser

## Open the website

Open `index.html` in a current desktop or mobile browser. No installation, local server or internet connection is required for the page or its illustrations. Google Fonts are an optional external request; system fallbacks are provided.

## Project structure

```text
.
├── .amazonq/rules/project-rules.md
├── assets/
│   ├── ASSET-SOURCES.md
│   ├── icons/
│   ├── images/
│   │   ├── designer/
│   │   ├── events/
│   │   ├── hero/
│   │   ├── printing/
│   │   ├── store/
│   │   └── wedding/
│   └── logo/
├── css/
│   ├── responsive.css
│   └── style.css
├── js/
│   ├── config.js
│   ├── main.js
│   ├── products.js
│   └── translations.js
├── favicon.svg
└── index.html
```

## Updating the site

### Logo

No original logo file was included in the supplied workspace. The current header/footer wordmark and favicon are provisional typographic artwork, not an approved replacement brand logo. To update them, add the business-provided logo under `assets/logo/`, update the brand markup in `index.html`, preserve the asset's proportions and colours, and replace the provisional favicon only with an approved suitable mark.

### Sample photographs

The current visuals are locally rendered textured WebP sample mockups (with original local SVG illustrations kept as fallbacks), not photographs of actual Sri Balaji Cards products or premises. See `assets/ASSET-SOURCES.md` for exact provenance, file sizes, and the upstream `generate_image` HTTP 503 note. Replace the files in `assets/images/` with licensed/business-provided photographs, update the matching `src`, dimensions and meaningful alt text in `index.html` and/or `js/products.js`, and retain a clear sample/illustrative notice until the imagery is verified. Storefront and location artworks (`assets/images/store/`) should remain clearly illustrative until authentic shop photographs are supplied.

### Products and prices

The 12 fictional catalogue records live in `js/products.js`. Add or remove records there using the existing fields: unique code, translation keys, category ID, demonstration price and relative image path. Product display names/descriptions and category labels are in both language dictionaries in `js/translations.js`. The price unit and sample label are also translated there. Update the visible sample-price disclaimer if the data's status changes. Verify all real designs and prices with the business before publishing.

### English and Telugu copy

Static content uses `data-i18n` keys in `index.html`; English (`en`) and Telugu (`te`) values live in `js/translations.js`. Dynamic product names, descriptions, categories and accessibility labels use the same dictionaries. Keep the two dictionaries in sync, preserve business/product codes where appropriate, and check Telugu line-height at phone widths. English is the default; the language choice is stored in local storage when browser storage is available.

### Business contact details

Optional contact settings are grouped in `js/config.js`; phone, WhatsApp, email and opening-hours values are deliberately empty because none were supplied. Add an action only after the business verifies the detail and provide an appropriate accessible label. The supplied address, Google Maps search link, Justdial reference, and primary deployed URL (`https://sribalajicardsv1.vercel.app/`) are configured. Obsolete Google Sites "Business Website" links and buttons have been removed. The map action is a standard Google Maps search link and does not request location or use a paid API.

## Demonstration content limitations

- Product names, designs and exact INR prices are fictional demonstration data only; they are not quotations or confirmed current offerings.
- The site makes no claim that its illustrations depict actual products, store premises or staff.
- No phone number, WhatsApp, email, opening hours, ratings, customer reviews, guarantees, certifications, awards or social profiles have been invented.
- The local business logo was not supplied; current wordmark and favicon are temporary typographic placeholders.
- The page is intentionally marked `noindex, nofollow` while demonstration content is present.

## UI refresh highlights (`sri-balaji-cards-ui-refresh` — "Heritage Atelier Showroom")

- Applied the "Heritage Atelier Showroom" editorial design system: lightweight inline-SVG cotton-paper grain overlay, warm ivory (`#FFFBF3`), elevated card surface (`#FFFDF9`), burgundy (`#681C32`, `#4D1023`), champagne gold (`#C5A46D`, `#987641`), charcoal (`#282323`), restrained shadows (`0 10px 28px rgba(40, 35, 35, 0.06)`), and `16–18px` body typography.
- Upgraded hero into an asymmetric layered split composition with a tilted vellum back-mat, double-gold hairline frame, lower-left sample caption, circular `"Established 1994"` medallion, and comfortable above-the-fold fit at `1280×720` and `1366×768`.
- Styled the 6-category gallery with subtle desktop stagger (`nth-child(3n+2)`), `4:3` image crops, and restrained arrow hover states.
- Upgraded sample visuals with 20 locally rendered textured `.webp` mockups (retaining `.svg` fallbacks and illustrative store/location artwork; documented in `assets/ASSET-SOURCES.md`).
- Removed all obsolete "Business Website" buttons/links (English & Telugu) and Google Sites URLs; aligned structured data, canonical, and Open Graph URLs with `https://sribalajicardsv1.vercel.app/`.
- Improved catalogue readability (`18–22px` titles, `15px` descriptions, `12–13px` metadata/qualifiers, `44px+` touch targets, `repeat(auto-fill, minmax(min(100%, 280px), 1fr))` responsive grid, `1` column below `480px`, live bilingual `#catalog-count`, smooth native `<dialog>` transition).
- Fixed narrow-viewport Telugu responsiveness (`minmax(0, 1fr)`, `min-width: 0`, `overflow-wrap: break-word`, `overflow-x: clip` on hero, verified across `320–1440px` and `150%` text zoom).
- Upgraded catalogue search to match both English and Telugu names, descriptions, categories, and product codes regardless of active display language.
- Added translated `highlightsLabel` `aria-label`, `aria-current="location"` on active navigation links, and dynamic `<meta name="description">` updates on language switch.
- Added a two-column **Showroom Visit & Sample Inquiry Helper + Interactive Gowliguda Map** section (`#contact`):
  - Client-side bilingual inquiry helper form (Full Name, Phone, 6-category Occasion selector, optional Sample Card Code prefilled from the product modal's *"Inquire About This Sample"* button, Notes/Quantity) with client-side validation, formatted summary box, and clipboard copy (`navigator.clipboard` + `textarea` fallback for `file://`). No backend or data transmission.
  - Interactive Google Maps embed centered on Gowliguda, Hyderabad with automatic offline/error fallback to the illustrative location SVG, paired with verified **Get Directions (Google Maps)** and **View on Justdial** buttons.

## Production launch checklist

1. Obtain and install the approved logo and real, authorized product/store photographs.
2. Verify business address, external links, actual product designs, availability and all prices with Sri Balaji Cards.
3. Confirm any contact details/opening hours before adding them; do not infer missing data.
4. Review English and Telugu copy with fluent speakers and the business.
5. Test all interactions, responsive widths, keyboard use, screen-reader labels, colour contrast and current browsers.
6. Remove the `noindex, nofollow` meta directive from `index.html` only when the website is verified and approved for public indexing. Add a canonical URL only after a genuine production domain is known.
7. Obtain explicit approval before any deployment or paid service. This project has not been deployed.

## Optional future deployment

The static files can be hosted on a static web host selected by the business. Deployment is outside this deliverable: no hosting provider, cloud resources, credentials or paid services have been configured.
