# SEO Final Performance & Mobile QA Report — jamco.pk

## 1. Static Asset & Rendering Review
- **Images:** 31 raster images converted to `.webp` (`8.74 MB → 1.78 MB`). Only `favicon.png` remains `.png` for browser/Apple Touch Icon compatibility.
- **Lazy Loading & LCP:**
  - Homepage (`index.html`): 28 of 30 static `<img>` tags have `loading="lazy" decoding="async"`; above-the-fold `header-logo.webp` and `hero-office.webp` remain eager for LCP.
  - All 10 Category Pages & 5 Blog Articles: Hero `.webp` image is eager; showcase gallery `.webp` images and footer logo use `loading="lazy" decoding="async"`.
- **CSS & JS Architecture:**
  - Category & Blog Pages: Use lightweight compiled stylesheet `/assets/css/jamco-pages.css` (~8 KB) + deferred `/assets/js/jamco-enquiry.js` — **zero render-blocking CSS framework JS**.
  - Homepage (`index.html`): **WARNING** — Still loads `https://cdn.tailwindcss.com` runtime JIT script in `<head>`. Recommended post-launch improvement: replace with compiled minified CSS.
- **Caching & Compression:** `.htaccess` configures `mod_deflate` and 1-year `mod_expires` for `.webp`/`.svg`.

## 2. Live Core Web Vitals (Mobile & Desktop)
- **Google PageSpeed Insights / Lighthouse (Mobile & Desktop):** **NOT VERIFIED** (requires live deployment on `https://jamco.pk/`).
