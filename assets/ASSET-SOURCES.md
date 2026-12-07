# Asset Sources and Licensing

All visual assets in `sri-balaji-cards-ui-refresh` are **local, original sample visuals** stored under `assets/`. No external image hotlinks or third-party commercial product photographs are used.

## Sample Mockup Generation & Fallback Policy

- **AI image generation (`generate_image` / `gemini-3.1-flash-image`):** Attempted and blocked by upstream server capacity (`HTTP 503 UNAVAILABLE: No capacity available for model gemini-3.1-flash-image on the server`).
- **Resolution:** High-resolution, studio-lit textured **WebP** sample mockups (20 files, `427.4 KB` total) were programmatically rendered locally using Python Pillow (`PIL`) with cotton/linen paper grain, directional daylight vignette, layered soft shadows, matching envelopes, wax seals, and gold-foil border details.
- **Fallbacks:** Every original local `.svg` sample illustration is retained alongside its `.webp` counterpart; `js/main.js` attaches a one-time `error` fallback (`.webp` → `.svg`) so product cards and modals never break.
- **Demonstration Honesty:** All product mockups and prices are fictional demonstration samples—not photographs of actual Sri Balaji Cards stock or premises. Storefront and location artworks (`assets/images/store/*.svg`) remain clearly illustrative until authentic shop photographs are supplied.

## Image Inventory

| Filename | Category / Role | Dimensions & Size | Origin / License |
|---|---|---|---|
| `favicon.svg` | Browser favicon | Vector SVG | Original local SVG (provisional typographic mark) |
| `assets/icons/ornament.svg` | Decorative ornament | Vector SVG | Original local SVG |
| `assets/images/hero/hero-invitation.webp` | Hero invitation suite (`.svg` fallback) | `760×800`, 40 KB | Locally rendered textured WebP sample mockup (own generated sample) |
| `assets/images/wedding/traditional.webp` | Category 01: Traditional Wedding (`.svg` fallback) | `640×480`, 23 KB | Locally rendered textured WebP sample mockup (own generated sample) |
| `assets/images/wedding/modern.webp` | Category 02: Modern Wedding (`.svg` fallback) | `640×480`, 15 KB | Locally rendered textured WebP sample mockup (own generated sample) |
| `assets/images/designer/designer.webp` | Category 03: Designer Invitations (`.svg` fallback) | `640×480`, 19 KB | Locally rendered textured WebP sample mockup (own generated sample) |
| `assets/images/events/engagement.webp` | Category 04: Engagement & Reception (`.svg` fallback) | `640×480`, 17 KB | Locally rendered textured WebP sample mockup (own generated sample) |
| `assets/images/events/birthday.webp` | Category 05: Birthday & Anniversary (`.svg` fallback) | `640×480`, 18 KB | Locally rendered textured WebP sample mockup (own generated sample) |
| `assets/images/events/festive.webp` | Category 06: Other Event Invitations (`.svg` fallback) | `640×480`, 19 KB | Locally rendered textured WebP sample mockup (own generated sample) |
| `assets/images/printing/printed-stationery.webp` | Printing Services showcase (`.svg` fallback) | `680×720`, 40 KB | Locally rendered textured WebP sample mockup (own generated sample) |
| `assets/images/wedding/product-001.webp` | `SBC-001` Royal Heritage — Traditional (`.svg` fallback) | `600×525`, 22 KB | Locally rendered textured WebP sample mockup (own generated sample) |
| `assets/images/wedding/product-002.webp` | `SBC-002` Floral Elegance — Modern (`.svg` fallback) | `600×525`, 15 KB | Locally rendered textured WebP sample mockup (own generated sample) |
| `assets/images/wedding/product-003.webp` | `SBC-003` Golden Tradition — Traditional (`.svg` fallback) | `600×525`, 21 KB | Locally rendered textured WebP sample mockup (own generated sample) |
| `assets/images/designer/product-004.webp` | `SBC-004` Royal Sapphire — Designer (`.svg` fallback) | `600×525`, 19 KB | Locally rendered textured WebP sample mockup (own generated sample) |
| `assets/images/wedding/product-005.webp` | `SBC-005` Ivory Grace — Modern (`.svg` fallback) | `600×525`, 16 KB | Locally rendered textured WebP sample mockup (own generated sample) |
| `assets/images/designer/product-006.webp` | `SBC-006` Grand Celebration — Designer (`.svg` fallback) | `600×525`, 27 KB | Locally rendered textured WebP sample mockup (own generated sample) |
| `assets/images/events/product-007.webp` | `SBC-007` Pastel Moments — Engagement (`.svg` fallback) | `600×525`, 16 KB | Locally rendered textured WebP sample mockup (own generated sample) |
| `assets/images/events/product-008.webp` | `SBC-008` Blooming Wishes — Birthday & Anniversary (`.svg` fallback) | `600×525`, 18 KB | Locally rendered textured WebP sample mockup (own generated sample) |
| `assets/images/events/product-009.webp` | `SBC-009` Festive Elegance — Other Events (`.svg` fallback) | `600×525`, 19 KB | Locally rendered textured WebP sample mockup (own generated sample) |
| `assets/images/wedding/product-010.webp` | `SBC-010` Classic Maroon — Traditional (`.svg` fallback) | `600×525`, 20 KB | Locally rendered textured WebP sample mockup (own generated sample) |
| `assets/images/designer/product-011.webp` | `SBC-011` Velvet Royal — Designer (`.svg` fallback) | `600×525`, 17 KB | Locally rendered textured WebP sample mockup (own generated sample) |
| `assets/images/events/product-012.webp` | `SBC-012` Garden Celebration — Engagement (`.svg` fallback) | `600×525`, 17 KB | Locally rendered textured WebP sample mockup (own generated sample) |
| `assets/images/store/storefront-illustration.svg` | About section storefront | `650×740` SVG | Original local SVG illustration (retained intentionally until real shop photo is supplied) |
| `assets/images/store/location-illustration.svg` | Contact section map artwork | `700×440` SVG | Original local SVG illustration (retained intentionally until real shop/map photo is supplied) |
