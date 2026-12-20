# SEO Remaining Tasks & Post-Deployment Checklist — jamco.pk

## 1. Approval & Production Deployment
- [ ] Review `seo-phase-1` branch (`SEO_PHASE_1_AUDIT_REPORT.md` & `SEO_PHASE_2_IMPLEMENTATION_REPORT.md`).
- [ ] Merge `seo-phase-1` → `main` and push to `iamjamalullah/Jamcopk` (triggers cPanel / GitHub Actions FTP deploy).

## 2. External Live-Server Verification (After Deploy)
- [ ] Verify `http://jamco.pk` and `https://www.jamco.pk` 301-redirect cleanly to `https://jamco.pk/`.
- [ ] Verify `https://jamco.pk/robots.txt`, `https://jamco.pk/sitemap.xml`, and all 10 category URLs return `HTTP 200`.
- [ ] Verify a non-existent URL (e.g., `https://jamco.pk/non-existent-test-page`) returns `HTTP 404` with `404.html`.
- [ ] Run Google PageSpeed Insights & Google Rich Results Test on `/` and sample category pages.

## 3. Manual Configuration & Credentials Needed
- [ ] **Google Analytics 4 (GA4):** Provide `G-XXXXXXXXXX` Measurement ID to install tracking in `index.html` and the 10 category pages.
- [ ] **Google Search Console (GSC):** Verify `jamco.pk`, submit `https://jamco.pk/sitemap.xml`, and request indexing for all 11 URLs.
- [ ] **Official Social URLs:** Provide JAMCO's verified Facebook, Instagram, LinkedIn, and TikTok URLs to replace the generic root URLs in `index.html` footer and JSON-LD `sameAs`.
- [ ] **Server-Side Enquiry Backend (Optional):** Currently, enquiry forms validate client-side and open WhatsApp / `mailto:info@jamco.pk`. If CRM/database lead storage is needed, connect a cPanel PHP mailer or form endpoint.

## 4. Phase 3+ Roadmap Items
- [ ] Migrate `index.html` off `cdn.tailwindcss.com` to pre-compiled CSS for faster homepage Core Web Vitals.
- [ ] Publish first 4 B2B buying guides under `/blog/` (Month 3 Content Calendar).
- [ ] Optimize Google Business Profile (Karachi) and begin Pakistan B2B directory citations.
