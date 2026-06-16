# Zoomind SEO / AEO Project

**Status:** Phase 1 Complete — deployed and live  
**Last updated:** May 4, 2026

---

## What This Project Is

A full SEO and AI Engine Optimization (AEO) overhaul of zoomind.co. The goal is to make the site rank better in Google and be accurately represented by AI systems (ChatGPT, Perplexity, Google AI Overviews, etc.) that crawl and summarize the web.

---

## Phase 1 — Completed ✅

### Infrastructure Built (via Lovable)
- `robots.txt` — allows all crawlers, points to sitemap
- `sitemap.xml` — 15 URLs submitted to Google Search Console
- `llms.txt` — plain-text brand brief for AI crawlers (Perplexity, ChatGPT, etc.)
- `public/api/` — static JSON files for AI agents to query product/ingredient/pricing data without scraping

### React Components Built
- `src/components/seo/StructuredData.tsx` — injects JSON-LD schemas (Organization, WebSite, Product, FAQPage) via useEffect
- `src/components/seo/PageSEO.tsx` — sets per-page title, description, canonical, OG, Twitter tags

### New Content Pages Built
- `/learn` hub + 3 articles: Natural Focus Supplements, ADHD Brain Nutrition, Phosphatidylserine & ADHD
- `/answers` hub + 3 pages: Does Zoomind Work, Zoomind Ingredients, Zoomind vs Prescription ADHD

### SEO Fixes Applied
- **Title updated:** `Zoomind | Natural Focus & Attention Support for Kids and Adults` (FDA-safe, no "ADHD supplement")
- **Duplicate JSON-LD removed:** index.html had Organization + Product appearing twice; consolidated to one @graph (Org+WebSite) + one Product
- **Ghost FAQPage schema removed** from homepage (was incorrectly firing on root route)
- **Duplicate meta tags fixed:** Two complete sets of og:*, twitter:* tags were rendering; SEOHead.tsx fixed to prevent double-injection
- **HelmetProvider confirmed** in place (`react-helmet-async ^2.0.5`, wrapped in `src/main.tsx`)
- **Contact email corrected** in schema: `support@zoomind.com` → `cs@zoomind.co`
- **OG image path fixed:** `/zoomind-og-image.png` → `/og-image.png`
- **Inner routes** now have unique metadata: /faq, /learn, /answers, /research, ADHDAssessment
- **Transactional pages** properly noindexed: ADHDQuiz, ADHDResults, Cart, PaymentSuccess, PaymentCanceled, NotFound
- **Google Search Console:** Homepage re-indexing requested May 4, 2026

### Google Search Console
- Property: `https://www.zoomind.co/` (URL-prefix, not domain property)
- Sitemap submitted: `https://www.zoomind.co/sitemap.xml`
- Status as of May 4: Page indexed, Product snippets valid (2), FAQ/Merchant listings had stale errors (will clear after re-crawl)

---

## Known Remaining Issues

| Issue | Status | Notes |
|-------|--------|-------|
| FAQ schema "2 invalid items" in Search Console | Will auto-resolve | Based on old crawl data; FAQPage fix deployed May 4 |
| Merchant listings "some invalid" | **Fixed May 7** | 2nd and 3rd offers were missing priceValidUntil, shippingDetails, hasMerchantReturnPolicy — added to all offers in index.html; deployed May 7 |
| CSR SPA = no Wave 1 metadata for inner routes | Accepted for now | All pages have correct Wave 2 metadata via Helmet |
| No SSR / prerendering | Future phase | Would require migrating from Vite SPA; low priority |

---

## Architecture Notes

- **Platform:** Lovable (Vite + React SPA, deployed on Vercel)
- **Rendering:** Client-Side Rendered (CSR) — Google uses Wave 2 (JS-rendered) for metadata
- **Meta tag system:** `react-helmet-async ^2.0.5`, `<HelmetProvider>` in `src/main.tsx`
- **SEO components:** `SEOHead.tsx` (global), `PageSEO.tsx` (per-page), `StructuredData.tsx` (JSON-LD)
- **Static schemas in index.html:** Organization+WebSite @graph + Product (for Wave 1 crawlers)
- **Dynamic schemas:** FAQPage injected only on /faq route via StructuredData component

---

## Phase 2 — Ideas / Next Steps

- Fix Merchant listings schema error in Search Console
- Monitor re-crawl results (2–4 weeks after May 4)
- Add `ItemList` schema to /learn and /answers hub pages
- Build more /learn and /answers content targeting long-tail keywords
- Consider prerendering (e.g. `vite-plugin-prerender`) for Wave 1 metadata on inner routes
- Track keyword rankings for: "natural focus supplement kids", "phosphatidylserine ADHD", "non-stimulant ADHD supplement"
