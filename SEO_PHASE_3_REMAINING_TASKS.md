# SEO Phase 3 — Remaining Manual Tasks & Tracking Setup

## 1. Conversion & GA4 Event Tracking (Requires GA4 Measurement ID)
> No fake tracking IDs were added. Once you provide your GA4 Measurement ID (`G-XXXXXXXXXX`), add the Google tag (`gtag.js`) to `index.html`, the 10 category pages, and the `/blog/` templates.

Recommended GA4 events to track (`assets/js/jamco-enquiry.js` already fires `gtag('event', 'generate_lead', ...)` when `window.gtag` is defined):
- `generate_lead` — B2B enquiry form submission on category pages & homepage modal
- `whatsapp_click` — Clicks on `https://wa.me/923337221552` links
- `phone_click` — Clicks on `tel:+923337221552` links
- `catalogue_download` — If a downloadable PDF Corporate Merchandise Catalogue button is added

## 2. Manual Off-Page & Local SEO Actions
- Claim/verify **Google Business Profile** for Karachi (`R-187 Pink Residency, Gulistan-e-Jouhar, Block 8`).
- Register/update NAP citations on `kcci.com.pk`, `pakistantradeportal.gov.pk`, `lookup.pk`, `tradekey.com`, `businesslisting.pk`, and `enic.pk`.
- Publish Months 2–6 blog articles from `SEO_PHASE_3_CONTENT_CALENDAR.md` (10 queued topics).
- Run the final combined Phase 1 + Phase 2 + Phase 3 end-to-end production-readiness audit before merging `seo-phase-1` → `main`.
