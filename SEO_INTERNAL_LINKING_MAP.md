# SEO Internal Linking Architecture — jamco.pk

## Hub-and-Spoke Structure

```
Homepage (/)
 ├── #services → Explore Specialized Category Pages (10 links)
 ├── Footer → Category Directory (10 links)
 │
 ├── /corporate-gifts/          ↔ gift-sets, promotional, merchandise, printing, stationery
 ├── /promotional-products/     ↔ merchandise, gifts, gift-sets, uniforms, printing
 ├── /customized-merchandise/   ↔ gifts, promotional, gift-sets, printing, uniforms
 ├── /corporate-gift-sets/      ↔ gifts, merchandise, promotional, printing, stationery
 ├── /office-supplies/          ↔ stationery, it-equipment, printing, school-supplies, gifts
 ├── /stationery/               ↔ office-supplies, printing, school-supplies, merchandise, gifts
 ├── /school-supplies/          ↔ uniforms, stationery, printing, office-supplies, it-equipment
 ├── /uniforms/                 ↔ school-supplies, merchandise, promotional, printing, gifts
 ├── /printing-solutions/       ↔ stationery, merchandise, gifts, office-supplies, school-supplies
 └── /it-equipment/             ↔ office-supplies, printing, stationery, school-supplies, merchandise
```

## Navigation Elements per Category Page
- **Header Nav:** Links to `/` and 6 top-level categories (`Corporate Gifts`, `Merchandise`, `Office Supplies`, `Uniforms`, `Printing`, `IT Equipment`) + Mobile Drawer with all 10 categories.
- **Breadcrumbs:** `Home (/) > Services (/#services) > Current Category`.
- **Related Categories Section:** 5 contextual category links at the bottom of each page.
- **Footer:** Two 5-link columns covering all 10 categories + link back to `/`.
- **Orphan Pages:** `0` (verified by `verify-seo-pages.js`).
