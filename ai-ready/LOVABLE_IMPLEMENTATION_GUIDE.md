# Zoomind AI-Ready Implementation Guide
**For use in Lovable editor — paste each step in order**

---

## What This Does

Makes Zoomind.co fully AI-searchable and agent-ready without touching the homepage design or conversion flow. When complete:

- AI assistants (ChatGPT, Perplexity, Claude, etc.) can accurately answer questions about Zoomind
- AI agents can fetch structured product/pricing/ingredient/FAQ data via clean JSON endpoints
- Google and AI crawlers see rich structured data (Product schema, FAQ schema, Organization schema)
- 8 new content pages exist at `/learn/*` and `/answers/*`
- The site has a complete sitemap and `llms.txt` AI discovery file

**Zero homepage changes. Zero risk to conversion.**

---

## Priority Order (do in this order)

| # | Step | Risk | Time |
|---|------|------|------|
| 1 | Add static API + public files | Zero | 2 min |
| 2 | Add JSON-LD to index.html | Zero | 2 min |
| 3 | Add SEO components | Zero | 2 min |
| 4 | Add routes to App.tsx | Very low | 3 min |
| 5 | Add new pages | Zero (new files) | 5 min |

---

## STEP 1 — Add Static Files to `/public/`

**Paste this to Lovable:**

> "Please create these new files exactly as I provide them. Do not modify any existing files."

### File: `public/api/product.json`
Paste contents from: `ai-ready/public/api/product.json`

### File: `public/api/pricing.json`
Paste contents from: `ai-ready/public/api/pricing.json`

### File: `public/api/ingredients.json`
Paste contents from: `ai-ready/public/api/ingredients.json`

### File: `public/api/faq.json`
Paste contents from: `ai-ready/public/api/faq.json`

### File: `public/robots.txt`
Paste contents from: `ai-ready/public/robots.txt`
> ⚠️ Check if `robots.txt` already exists. If it does, **replace** it entirely — the new version adds AI crawler allowances.

### File: `public/sitemap.xml`
Paste contents from: `ai-ready/public/sitemap.xml`

### File: `public/llms.txt`
Paste contents from: `ai-ready/public/llms.txt`
> This is a NEW file type — plain-text summary of your product for LLMs to read.

**Verify:** After deploying, visit https://www.zoomind.co/api/product.json — you should see raw JSON.

---

## STEP 2 — Add JSON-LD Schema to `index.html`

**Paste this to Lovable:**

> "In the file `index.html`, find the closing `</head>` tag. Add the following two `<script type='application/ld+json'>` blocks just before that closing tag. Do not change anything else in index.html."

Paste contents from: `ai-ready/index-html-schema-to-add.html`

**What this adds:**
- Organization schema (Zoomind brand info)
- WebSite schema with SearchAction
- Product schema with all 3 pricing tiers, ratings, and shipping details

**Verify:** Use Google's Rich Results Test at https://search.google.com/test/rich-results — paste your URL and check for Product results.

---

## STEP 3 — Add SEO Components

**Paste this to Lovable:**

> "Please create these two new files. They will be used by the new pages we're adding."

### File: `src/components/seo/StructuredData.tsx`
Paste contents from: `ai-ready/src/components/seo/StructuredData.tsx`

### File: `src/components/seo/PageSEO.tsx`
Paste contents from: `ai-ready/src/components/seo/PageSEO.tsx`

---

## STEP 4 — Add New Page Files

**Paste this to Lovable:**

> "Please create all of the following new page files. These are brand new files — do not modify any existing pages."

### Learn Pages:
- `src/pages/learn/index.tsx` ← contents from `ai-ready/src/pages/learn/index.tsx`
- `src/pages/learn/NaturalFocusSupplements.tsx` ← contents from same file
- `src/pages/learn/ADHDBrainNutrition.tsx` ← contents from same file
- `src/pages/learn/PhosphatidylserineADHD.tsx` ← contents from same file

### Answer Pages:
- `src/pages/answers/index.tsx` ← contents from `ai-ready/src/pages/answers/index.tsx`
- `src/pages/answers/DoesZoomindWork.tsx` ← contents from same file
- `src/pages/answers/ZoomindIngredients.tsx` ← contents from same file
- `src/pages/answers/ZoomindVsPrescription.tsx` ← contents from same file

---

## STEP 5 — Add Routes to `App.tsx`

**Paste this to Lovable:**

> "In `App.tsx`, find the existing `<Routes>` block. Add these import statements at the top of the file and these `<Route>` elements inside the existing `<Routes>` block. Do not change any existing routes."

**Imports to add at the top:**
```tsx
import LearnHub from "@/pages/learn/index";
import NaturalFocusSupplements from "@/pages/learn/NaturalFocusSupplements";
import ADHDBrainNutrition from "@/pages/learn/ADHDBrainNutrition";
import PhosphatidylserineADHD from "@/pages/learn/PhosphatidylserineADHD";
import AnswersHub from "@/pages/answers/index";
import DoesZoomindWork from "@/pages/answers/DoesZoomindWork";
import ZoomindIngredients from "@/pages/answers/ZoomindIngredients";
import ZoomindVsPrescription from "@/pages/answers/ZoomindVsPrescription";
```

**Routes to add inside `<Routes>`:**
```tsx
<Route path="/learn" element={<LearnHub />} />
<Route path="/learn/natural-focus-supplements" element={<NaturalFocusSupplements />} />
<Route path="/learn/adhd-brain-nutrition" element={<ADHDBrainNutrition />} />
<Route path="/learn/phosphatidylserine-adhd" element={<PhosphatidylserineADHD />} />
<Route path="/answers" element={<AnswersHub />} />
<Route path="/answers/does-zoomind-work" element={<DoesZoomindWork />} />
<Route path="/answers/zoomind-ingredients" element={<ZoomindIngredients />} />
<Route path="/answers/zoomind-vs-prescription-adhd" element={<ZoomindVsPrescription />} />
```

---

## Verification Checklist

After all steps are deployed, verify:

| Check | URL | What to look for |
|-------|-----|-----------------|
| API endpoints live | `/api/product.json` | Raw JSON data |
| API endpoints live | `/api/pricing.json` | Raw JSON data |
| API endpoints live | `/api/ingredients.json` | Raw JSON data |
| API endpoints live | `/api/faq.json` | Raw JSON data |
| LLMs.txt | `/llms.txt` | Plain text summary |
| Sitemap | `/sitemap.xml` | All pages listed |
| Robots.txt | `/robots.txt` | AI crawlers allowed |
| Product schema | Google Rich Results Test | Product card shows |
| Learn hub | `/learn` | Page renders |
| Learn article | `/learn/natural-focus-supplements` | Page renders |
| Answers hub | `/answers` | Page renders |
| Answers article | `/answers/does-zoomind-work` | Page renders |

---

## What Was NOT Changed

- ✅ Homepage (`/`) — untouched
- ✅ FAQ page (`/faq`) — untouched
- ✅ Blog/Research page — untouched
- ✅ ADHD Quiz — untouched
- ✅ Checkout flow — untouched
- ✅ All existing routes — untouched
- ✅ Affiliate system — untouched
- ✅ Admin pages — untouched

---

## File Map

```
ai-ready/
├── LOVABLE_IMPLEMENTATION_GUIDE.md    ← this file
├── index-html-schema-to-add.html      ← JSON-LD for index.html
├── public/
│   ├── robots.txt                     → public/robots.txt
│   ├── sitemap.xml                    → public/sitemap.xml
│   ├── llms.txt                       → public/llms.txt
│   └── api/
│       ├── product.json               → public/api/product.json
│       ├── pricing.json               → public/api/pricing.json
│       ├── ingredients.json           → public/api/ingredients.json
│       └── faq.json                   → public/api/faq.json
└── src/
    ├── routes-to-add.tsx              ← route snippets for App.tsx
    ├── components/seo/
    │   ├── StructuredData.tsx         → src/components/seo/StructuredData.tsx
    │   └── PageSEO.tsx                → src/components/seo/PageSEO.tsx
    └── pages/
        ├── learn/
        │   ├── index.tsx              → src/pages/learn/index.tsx
        │   ├── NaturalFocusSupplements.tsx
        │   ├── ADHDBrainNutrition.tsx
        │   └── PhosphatidylserineADHD.tsx
        └── answers/
            ├── index.tsx              → src/pages/answers/index.tsx
            ├── DoesZoomindWork.tsx
            ├── ZoomindIngredients.tsx
            └── ZoomindVsPrescription.tsx
```

---

*Generated April 24, 2026 | Zoomind AI-Ready Implementation*
