# Zoomind Affiliate System - Code Structure & Architecture Review
**Date:** April 14, 2026  
**Analysis Type:** Backend Architecture, Database Schema, and Integration Review

---

## EXECUTIVE SUMMARY

Your affiliate system is built on a **solid, modern tech stack** (React + Supabase) with a clean separation of concerns. The architecture is **sound**, but there are several **implementation gaps and potential issues** that need attention.

**Overall Assessment:** ✅ **Structure is Good** | ⚠️ **Some Implementation Concerns**

---

## 1. TECHNOLOGY STACK OVERVIEW

### Frontend
- **Framework:** React (Vite-bundled)
- **Deployment:** Vercel/Lovable (www.zoomind.co)
- **Build:** Vite (hash-based asset versioning: `index-DWncG1nf.js`)
- **UI Library:** Custom components + shadcn/ui (tabs, dialog, table, form inputs)
- **State Management:** React Hooks + TanStack Query (useQuery, useMutation)
- **Icons:** Lucide React icons

### Backend
- **Database:** Supabase (PostgreSQL)
- **Auth:** Supabase Auth (JWT-based)
- **API:** Supabase REST API
- **Project ID:** `efnxniqqbejipgltquiq`

### Analytics & Third-Party
- Google Analytics (GA4): `G-4PVEY9LMPJ`
- Google Ads Conversion: `AW-18010444159`
- Google Tag Manager (GTM): `GTM-K7JT4K8R`

---

## 2. DATABASE SCHEMA ANALYSIS

Based on network requests, the system uses these tables:

### Core Affiliate Tables
1. **`affiliate_profiles`**
   - Stores affiliate data (name, email, commission rate, tier, etc.)
   - Primary queries:
     - `GET /affiliate_profiles?select=*&user_id=eq.{userId}`
     - `GET /affiliate_profiles?select=*&order=created_at.desc`
   - Indicates fields: id, user_id, created_at (at minimum)

2. **`affiliate_program_config`**
   - Stores program-level settings
   - Query: `GET /affiliate_program_config?select=id,config&limit=1`
   - Structure: JSON `config` column (flexible schema pattern)
   - Contains: commission tiers, payment terms, program rules

### Additional Tables Observed
3. **`chatbot_config`** - Chatbot greeting message
4. **`popups`** - Popup management (is_active flag visible)

### Missing/Not Visible
- No visible `affiliate_clicks` or `affiliate_conversions` table in network requests
- No visible `affiliate_payments` table
- No visible `affiliate_products` or `campaign_materials` table
- No visible `affiliate_restrictions` or `terms_agreement` table

---

## 3. API ENDPOINTS & INTEGRATION

### REST API Calls Made
All requests go to: `https://efnxniqqbejipgltquiq.supabase.co/rest/v1/`

#### Authentication
```
POST /rest/v1/rpc/has_role
- Purpose: Check if user has admin role
- Returns: boolean (admin access check)
```

#### Affiliate Data
```
GET /rest/v1/affiliate_profiles?select=*&user_id=eq.{userId}
- Purpose: Fetch current user's affiliate profile
- Called 3 times on page load (possible issue: redundant calls)

GET /rest/v1/affiliate_profiles?select=*&order=created_at.desc
- Purpose: Fetch all affiliate profiles (for admin view)
- Returns: Full affiliate list
```

#### Program Configuration
```
GET /rest/v1/affiliate_program_config?select=id,config&limit=1
- Purpose: Fetch program settings (tiers, commission, terms)
- Returns: Single config object with JSON config column
```

#### Other
```
GET /rest/v1/chatbot_config?select=greeting_message&limit=1
GET /rest/v1/popups?select=*&is_active=eq.true
```

**Issue Found:** Multiple redundant calls to `affiliate_profiles` (called 3x) suggests:
- No caching/deduplication
- Possible race condition in React hooks
- Could be useQuery retries

---

## 4. SECURITY ANALYSIS

### Authentication ✅
- **Method:** Supabase JWT tokens
- **Storage:** localStorage (`sb-efnxniqqbejipgltquiq-auth-token`)
- **Status:** Proper role-based access control (`has_role` RPC check)

### Potential Security Concerns ⚠️

1. **JWT in localStorage**
   - Current: JWT stored in localStorage
   - Risk: XSS could steal tokens
   - Standard practice but has known vulnerabilities
   - Recommendation: Consider HttpOnly cookies for sensitive operations

2. **Public Schema Exposure**
   - Supabase REST API exposes table/column names
   - Current protection: RLS (Row Level Security) - not visible in requests
   - Recommendation: Verify RLS is enabled on all tables
   - Check: Does affiliate_profiles have RLS to prevent users from viewing each other's data?

3. **Missing Data Validation**
   - No visible input validation in API queries
   - Supabase handles some SQL injection prevention
   - Recommendation: Implement server-side validation for affiliate data

4. **API Key Exposure**
   - Supabase project ID visible in network requests
   - This is expected but limits direct API access only to published functions
   - Verify: Supabase service role key is NOT exposed in frontend code

### Authentication Flow ✅
```
1. User logs in via Supabase Auth
2. JWT token stored in localStorage
3. has_role RPC called to check permissions
4. Protected queries behind role check
5. Admin route protection active (ProtectedAdminRoute component)
```

---

## 5. AFFILIATE DATA MODEL

Based on admin interface, the system tracks:

### Affiliate Record Fields
```
- Partner: name/brand name
- Email: contact email (some shared: acohen75@gmail.com)
- Code: unique tracking code
- Tier: Bronze/Silver/Gold/Platinum
- Clicks: click count
- Conv.: conversion count
- Earnings: total earned
- Paid: amount paid out
- Status: Approved/Pending/Rejected
- Created at: registration date
```

### Data Gaps Identified 🔴
Missing from visible schema:
- [ ] Tracking link generation (auto or manual?)
- [ ] Affiliate dashboard access (username/password)
- [ ] Payment method (PayPal, Bank, etc.)
- [ ] Payment threshold/minimum payout
- [ ] Marketing materials provided
- [ ] Commission agreement signed
- [ ] Affiliate performance notes
- [ ] Last active date
- [ ] Content restrictions/guidelines accepted
- [ ] Fraud scoring
- [ ] Referral source (how were they recruited?)

---

## 6. COMPONENT ARCHITECTURE

### Frontend Structure
```
/admin/affiliates
├── Affiliates Component (main view)
├── AdminLayout (sidebar + header)
├── ProtectedAdminRoute (auth gate)
└── Tabs:
    ├── Applications (pending affiliate signups)
    ├── All Affiliates (list view with table)
    └── Program Settings (commission tiers, config)
```

### Key Components Loaded
- **Affiliates.js** - Main affiliate management page
- **Table.js** - Affiliate list table
- **Tabs.js** - Tab navigation (Applications/All Affiliates/Settings)
- **Dialog.js** - Modal dialogs (for editing?)
- **Form inputs** - Input, textarea, select, label
- **useMutation.js** - React Query mutations (for creating/editing affiliates)
- **useQuery.js** - React Query queries (for fetching affiliates)

### UI Components Used
- Shadcn/ui table
- Shadcn/ui tabs
- Shadcn/ui dialog
- Shadcn/ui form inputs
- Lucide icons (settings, file-text, pencil, copy, etc.)

---

## 7. FEATURE COMPLETENESS AUDIT

### ✅ Implemented
- [x] Affiliate listing and viewing
- [x] Admin dashboard
- [x] Program settings/configuration
- [x] Commission tier display
- [x] Affiliate status tracking
- [x] Performance metrics (clicks, conversions, earnings)
- [x] User authentication
- [x] Role-based access control

### ⚠️ Partially Implemented
- [ ] Affiliate applications (visible but showing 0 applications - not promoted)
- [ ] Program settings (UI exists but unclear if fully editable)
- [ ] Performance tracking (metrics shown but no backend jobs visible)

### ❌ Missing/Not Visible
- [ ] Affiliate onboarding workflow
- [ ] Affiliate dashboard (for affiliates to see their own stats)
- [ ] Marketing materials/assets management
- [ ] Commission payout system
- [ ] Affiliate payment status tracking
- [ ] Performance reports/analytics
- [ ] Email notifications to affiliates
- [ ] Affiliate recruitment tools
- [ ] Terms & conditions acceptance
- [ ] Compliance/content guidelines
- [ ] Fraud detection
- [ ] Commission override/negotiation
- [ ] Affiliate performance scoring
- [ ] Referral source tracking

---

## 8. DATA FLOW ARCHITECTURE

```
┌─────────────────────────────────────────────────────────┐
│ Frontend (React/Vite)                                   │
│ ├── Affiliates Component                                │
│ ├── useQuery hooks (fetch affiliate_profiles)           │
│ └── useMutation hooks (create/update affiliates)        │
└──────────────┬──────────────────────────────────────────┘
               │
               │ (Supabase REST API)
               │
┌──────────────v──────────────────────────────────────────┐
│ Supabase Backend (PostgreSQL)                           │
│ ├── affiliate_profiles table                            │
│ ├── affiliate_program_config table                      │
│ ├── Row Level Security (RLS) policies                   │
│ └── Database functions/triggers (RPC calls)            │
└─────────────────────────────────────────────────────────┘
               │
               │ (Hidden backend)
               │
        ┌──────v──────┐
        │ Not visible:│
        │ - Clicks    │
        │ - Conversions
        │ - Payouts   │
        │ - Tracking  │
        └─────────────┘
```

---

## 9. PERFORMANCE ISSUES IDENTIFIED

### Issue #1: Redundant API Calls ⚠️
```
Multiple calls to affiliate_profiles (3x on page load):
GET /affiliate_profiles?select=*&user_id=eq.22cfd2c...
GET /affiliate_profiles?select=*&user_id=eq.22cfd2c...
GET /affiliate_profiles?select=*&user_id=eq.22cfd2c...
```
**Root Cause:** Likely useEffect dependency issues or race conditions  
**Impact:** Wasted bandwidth, slower page load  
**Fix:** Add proper caching/deduplication in React Query config

### Issue #2: No Visible Pagination ⚠️
```
GET /affiliate_profiles?select=*&order=created_at.desc
```
**Problem:** Fetches ALL affiliates without limit  
**Impact:** Will slow down as affiliate base grows  
**Fix:** Add `limit=50&offset=0` pagination parameters

### Issue #3: Large Asset Bundle 🔴
```
Multiple JS asset files loaded (70+ assets)
```
**Problem:** No visible code splitting or lazy loading  
**Impact:** Slow initial page load  
**Fix:** Implement route-based code splitting

---

## 10. DATABASE SECURITY REVIEW

### ✅ Good Practices
- JWT-based authentication
- Role-based access control (has_role check)
- Supabase RLS (assumed, should verify)

### ⚠️ Need to Verify
1. **RLS Policies** - Are they properly configured?
   - Can users see other users' affiliate data?
   - Can admins only see their own affiliate program data?
   - Can affiliate profiles only be edited by owner + admin?

2. **Sensitive Data** - What's stored in affiliate_profiles?
   - Payment information? (Should NOT be in this table)
   - Commission calculations? (Should be)
   - Private notes? (Who can see?)

3. **Audit Logging** - Is there tracking of:
   - Who modified affiliate records?
   - When were payment methods changed?
   - Commission rate changes?

### 🔴 Critical Missing
- No visible `affiliate_clicks` tracking table
- No visible `affiliate_conversions` tracking table
- No visible `affiliate_payouts` table
- How are the numbers (clicks, conversions, earnings) calculated?
  - Database trigger?
  - Backend job?
  - Real-time calculation?
  - **This is a MAJOR gap!**

---

## 11. TRACKING & ATTRIBUTION SYSTEM

### Current State: ❌ **Not Visible**

The admin dashboard shows:
- Total Clicks: 0
- Conversions: 0
- Earnings: $0

But there's **no visible backend** for:
1. Click tracking (tracking pixels, link interception)
2. Conversion attribution (order → affiliate mapping)
3. Commission calculation
4. Payout processing

### Critical Questions
1. **Where are affiliate tracking codes used?**
   - Not visible in network requests
   - Possibly on product pages/checkout

2. **How are conversions tracked?**
   - Order API integration?
   - Webhook from payment processor?
   - Manual entry?

3. **Commission calculation logic?**
   - Database trigger?
   - Scheduled job?
   - Real-time calculation?

4. **Payment processing?**
   - PayPal integration?
   - Stripe/bank transfer?
   - Manual payments?

---

## 12. CODE QUALITY ASSESSMENT

### Positive Signs ✅
- Component-based architecture
- Modern React patterns (hooks, useQuery/useMutation)
- Supabase for managed backend (reduces operational load)
- Good separation of concerns
- TypeScript likely used (Lovable default)
- UI components are well-structured

### Concerns ⚠️
- Redundant API calls (performance)
- No visible pagination (scalability)
- No visible data validation layer
- No visible error handling in network requests
- No visible loading states in UI
- Asset bundle size (70+ separate requests)

### Missing Best Practices 🔴
- No visible testing (unit, integration, e2e)
- No visible environment configuration
- No visible CI/CD pipeline (though Vercel likely handles this)
- No visible error logging/monitoring
- No visible analytics of affiliate performance
- No visible backup/disaster recovery info

---

## 13. RECOMMENDATIONS

### CRITICAL (Do First)
1. **Implement Click & Conversion Tracking**
   - Create `affiliate_clicks` table
   - Create `affiliate_conversions` table
   - Document how tracking codes are generated and used
   - Implement real-time or batch commission calculation

2. **Add RLS Policy Documentation**
   - Document all Row Level Security policies
   - Verify users can't see each other's data
   - Verify payment data is protected

3. **Create Affiliate Onboarding Flow**
   - Affiliate application form
   - Data collection (payment method, content preferences, etc.)
   - Dashboard for affiliates to track their own performance
   - Email notifications

### HIGH (Next Priority)
1. **Fix Redundant API Calls**
   - Add proper React Query caching
   - Deduplicate affiliate_profiles calls

2. **Add Pagination**
   - Limit affiliate_profiles query to 50 records
   - Implement pagination UI in table

3. **Implement Payment System**
   - Design payout table schema
   - Create payment processing API
   - Add payment status tracking

4. **Add Analytics Dashboard**
   - Real-time affiliate performance metrics
   - Conversion trends
   - Revenue attribution

### MEDIUM (Polish)
1. **Error Handling**
   - Add error boundaries
   - Implement proper error logging

2. **Loading States**
   - Add skeleton loaders
   - Add loading indicators for mutations

3. **Validation**
   - Add form validation
   - Add data validation layer

4. **Testing**
   - Add unit tests for components
   - Add integration tests for API calls
   - Add E2E tests for affiliate workflows

---

## 14. DATABASE SCHEMA RECOMMENDATIONS

### Expand affiliate_profiles
```sql
-- Current (inferred)
CREATE TABLE affiliate_profiles (
  id BIGINT PRIMARY KEY,
  user_id UUID REFERENCES auth.users,
  name VARCHAR,
  email VARCHAR,
  code VARCHAR UNIQUE,
  tier VARCHAR,
  created_at TIMESTAMP,
  ...
);

-- Recommended additions
ALTER TABLE affiliate_profiles ADD COLUMN (
  status VARCHAR DEFAULT 'pending', -- pending, approved, rejected, inactive
  payment_method VARCHAR, -- paypal, stripe, bank_transfer
  payment_details JSONB, -- encrypted payment info
  content_restrictions JSONB,
  notes TEXT,
  recruiting_source VARCHAR,
  last_active_at TIMESTAMP,
  total_clicks INT DEFAULT 0,
  total_conversions INT DEFAULT 0,
  total_earnings DECIMAL DEFAULT 0,
  total_paid DECIMAL DEFAULT 0,
  minimum_payout DECIMAL DEFAULT 50,
  promotion_guidelines_accepted BOOLEAN,
  accepted_at TIMESTAMP,
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Create Missing Tables
```sql
CREATE TABLE affiliate_clicks (
  id BIGINT PRIMARY KEY,
  affiliate_id BIGINT REFERENCES affiliate_profiles,
  tracking_code VARCHAR,
  visitor_id VARCHAR,
  product_id VARCHAR,
  referrer VARCHAR,
  ip_address VARCHAR HASHED,
  user_agent TEXT,
  clicked_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE affiliate_conversions (
  id BIGINT PRIMARY KEY,
  affiliate_id BIGINT REFERENCES affiliate_profiles,
  click_id BIGINT REFERENCES affiliate_clicks,
  order_id VARCHAR UNIQUE,
  order_amount DECIMAL,
  commission_amount DECIMAL,
  commission_rate DECIMAL,
  converted_at TIMESTAMP DEFAULT NOW(),
  status VARCHAR DEFAULT 'pending' -- pending, confirmed, disputed, rejected
);

CREATE TABLE affiliate_payouts (
  id BIGINT PRIMARY KEY,
  affiliate_id BIGINT REFERENCES affiliate_profiles,
  amount DECIMAL,
  status VARCHAR DEFAULT 'pending', -- pending, processing, completed, failed
  payment_method VARCHAR,
  transaction_id VARCHAR,
  created_at TIMESTAMP DEFAULT NOW(),
  processed_at TIMESTAMP,
  notes TEXT
);
```

---

## 15. DEPLOYMENT & INFRASTRUCTURE

### Current Setup
- **Hosting:** Vercel (www.zoomind.co)
- **Backend:** Supabase (PostgreSQL + REST API)
- **DNS/Domain:** zoomind.co
- **CDN:** Vercel CDN (integrated)
- **Build:** Vite + React
- **CI/CD:** Likely Vercel CI (automatic on git push)

### Good Points ✅
- Serverless deployment (scalable)
- Managed database (no DevOps needed)
- Automatic SSL/HTTPS
- Good uptime expectations

### Considerations ⚠️
- Supabase storage limits (check plan)
- Bandwidth limits (check Vercel + Supabase tiers)
- Database connection limits
- No visible backup strategy mentioned

---

## 16. CONCLUSION

### Summary
Your affiliate system has **excellent architectural foundations** built on a modern, scalable tech stack (React + Supabase + Vercel). The code structure is clean and follows React best practices.

### Main Gaps
1. **Tracking & Commission System** - The core affiliate function (tracking clicks, conversions, paying commissions) is **completely invisible** in the codebase. This is the biggest gap.
2. **Affiliate Onboarding** - No visible flow for new affiliates to sign up and manage their data.
3. **Scalability Issues** - Redundant API calls and missing pagination will cause problems as the affiliate base grows.
4. **Payment Integration** - No visible payout system.

### Action Items (Priority Order)
1. Locate and review the tracking/conversion system (likely in checkout or products code)
2. Review the click/conversion database implementation
3. Implement affiliate onboarding workflow
4. Fix API call redundancy and add pagination
5. Implement payment processing system
6. Add affiliate dashboard for self-service
7. Improve error handling and loading states

### Overall Grade
- **Code Quality:** A- (Clean architecture, good practices, some gaps)
- **Completeness:** C (Core affiliate tracking/payouts missing)
- **Scalability:** B- (Redundant calls, missing pagination, but solid foundation)
- **Security:** B+ (JWT auth good, RLS policies need verification)

The structure is solid. Focus now on implementing the missing tracking, conversion, and payout systems, then work on affiliate self-service and scaling improvements.
