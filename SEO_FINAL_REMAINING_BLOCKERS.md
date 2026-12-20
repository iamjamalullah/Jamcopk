# SEO Final Remaining Blockers & Post-Deploy Checklist — jamco.pk

## Critical Blockers: **0**
There are **no critical local code blockers** preventing a merge of `seo-phase-1` → `main` once approved.

## Outstanding Live & Manual Items
1. **Merge & Deploy Approval:** Merge `seo-phase-1` into `main` and push to `jamcopk/main` (triggers cPanel / GitHub Actions FTP deploy).
2. **Live HTTP & Redirect Verification (Post-Deploy):**
   - Verify `http://jamco.pk` and `https://www.jamco.pk` return `301` → `https://jamco.pk/`.
   - Verify all 17 canonical URLs + `robots.txt` + `sitemap.xml` return `HTTP 200`.
   - Verify a missing URL returns `HTTP 404` with `404.html`.
   - Verify GZIP (`Content-Encoding: gzip`) and security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`).
3. **Google Search Console & GA4:**
   - Verify `jamco.pk` in GSC and submit `https://jamco.pk/sitemap.xml`.
   - Add real GA4 Measurement ID (`G-XXXXXXXXXX`) when provided.
4. **Google PageSpeed Insights & Rich Results Test:** Run live tests on `/` and sample category/blog URLs after deploy.
5. **Social Profile URLs & GBP:** Replace generic footer social links (`https://facebook.com`, etc.) with JAMCO's official profile URLs and optimize Google Business Profile for Karachi.
6. **Optional Post-Launch Performance:** Migrate `index.html` off `cdn.tailwindcss.com` to compiled minified CSS.
