# Development Roadmap

**Project:** MUKSAFAL Agric & Trading Company Website & Private Admin Dashboard  
**Version:** 3.0  
**Date:** 16 December 2026

---

## Phase 1 — Corporate Frontend Baseline (Completed & Preserved)
- React + Vite corporate website with Home, About Us, Our Services, Commodities/Products, Request a Quote, Contact Us, brand colour tokens, 12 optimised agricultural photos, responsive layout, and accessibility checks.

## Phase 2 — v3.0 Documentation & Architecture Alignment (Current)
- Pivot strictly to a MUKSAFAL company showcase & enquiry website with a private staff administrator dashboard (removing all open marketplace / third-party seller concepts).
- Update SRS, System Architecture, Database Design, Admin Dashboard Specification, Security Rules, API Design, UI/UX Guidelines, and Deployment Guide.

## Phase 3 — Firebase Rules & Express Backend Refactor (`firebase/`, `backend/`)
- Simplify `firebase/firestore.rules`, `firebase/storage.rules`, and `firebase/firestore.indexes.json` for `products`, `services`, `enquiries`, `siteContent`, and `adminLogs`.
- Remove marketplace-only routes (`listings`, `users`, `categories`, `favourites`, `reports`, `notifications`) and replace with clean `products`, `services`, `siteContent`, `enquiries`, and admin-only `/api/admin/*` routes.
- Add `seedCompanyData.js` and update backend automated security/validation tests.

## Phase 4 — Frontend Enhancement & Private Admin Dashboard (`src/`)
- Preserve all working corporate pages and components; add **Our Products** (`/products` with `/commodities` alias), **Product Details** (`/products/:slug`), and **Service Details** (`/services/:slug`).
- Connect public pages to live backend data with graceful fallback to bundled company data when Firebase is unconfigured.
- Connect Quote, Product Enquiry, Service Enquiry, and Contact forms to `POST /api/enquiries` plus click-to-call, email, and WhatsApp contact actions when configured.
- Build private **Admin Login** (`/admin/login`) and **Administrator Dashboard** (`/admin`) to manage products, availability, services, enquiries, and company content.

## Phase 5 — Testing, Verification & GitHub Push
- Run backend unit/security tests (`npm test`), frontend production build (`npm run build`), and headless Chrome responsive/functional QA across `320px–1440px`.
- Push verified milestones cleanly to GitHub (`muktarscholar123/Web` inside `websites/`).
