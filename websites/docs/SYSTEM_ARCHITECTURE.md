# System Architecture

**Project:** MUKSAFAL Agric & Trading Official Company Website  
**Version:** 3.1  
**Date:** 16 December 2026

---

## 1. Three-Tier Architecture

```text
+----------------------------------------------------------------------+
|                Browser (Mobile / Tablet / Desktop)                   |
|     React.js + Vite + Tailwind CSS + React Router + Lucide React     |
|                                                                      |
|  +---------------------------------+  +---------------------------+  |
|  | Public Company Website          |  | Private Admin Area        |  |
|  | /, /about, /products,           |  | /admin/login              |  |
|  | /products/:slug, /services,     |  | /admin/* (12-item sidebar |  |
|  | /services/:slug,                |  | CMS for products,         |  |
|  | /request-a-quote, /contact,     |  | services, categories,     |  |
|  | /privacy-policy, /terms-of-use  |  | enquiries, quotes,        |  |
|  +---------------------------------+  | site content & settings)  |  |
|                  |                    +---------------------------+  |
|        Public HTTPS REST API                    |                    |
|        (Products, Services,          Firebase Auth (Admin Sign-In)   |
|         Categories, SiteContent,     + Firebase Storage Uploads      |
|         Enquiries, Quote Requests)   + Bearer Firebase ID Token      |
+------------------|------------------------------|--------------------+
                   v                              v
+------------------------------------+  +------------------------------+
|  Separate Node.js + Express.js API |  |      Firebase Platform       |
|  (backend/)                        |  |                              |
|  - Modular routes & controllers    |->| - Firebase Authentication    |
|  - verifyAdminToken middleware     |  |   (Authorised admins only)   |
|  - Zod validation & XSS sanitise   |  | - Cloud Firestore (9 colls)  |
|  - Helmet, CORS, Rate Limiting     |  | - Firebase Storage           |
|  - Firebase Admin SDK              |  |   (products/, services/,     |
|  - Centralised error handling      |  |    company/)                 |
+------------------------------------+  | - Firestore & Storage Rules  |
                                        +------------------------------+
```

---

## 2. Preserving the Existing Project Structure

Rather than forcing an unnecessary folder rewrite, the project adapts cleanly around the existing working Vite root:

```text
muksafal-website/
├── index.html                        # Root HTML with Open Graph & Organization JSON-LD
├── package.json                      # Frontend dependencies (React, Vite, Tailwind, Router, Lucide, Firebase)
├── vite.config.js                    # Vite + Tailwind v4 plugin + /api proxy
├── .env.example                      # Public VITE_* environment template (no private keys)
├── public/
│   ├── favicon.svg
│   ├── robots.txt                    # NEW: Search engine crawl rules
│   ├── sitemap.xml                   # NEW: Public routes sitemap
│   └── images/                       # Preserved 12 optimised agricultural photos
├── src/
│   ├── components/
│   │   ├── layout/                   # Preserved Header, Footer, Layout, PageContainer
│   │   ├── common/                   # Preserved Button, PageHeading, FormField, ScrollToTop, SEOHead
│   │   ├── home/                     # Preserved HeroSection, ServiceCard, FeaturedCommodityCard, CallToActionSection
│   │   ├── commodities/              # Preserved Product search, filter, grid, card, empty state
│   │   ├── forms/                    # Preserved FormNotice, QuoteRequestForm, ContactForm + ReusableEnquiryForm
│   │   ├── auth/                     # AdminRoute.jsx (admin-only guard)
│   │   └── admin/                    # Admin sidebar layout, image uploader, product/service/category/enquiry/quote/content managers
│   ├── context/
│   │   ├── AuthContext.jsx           # Admin-only Firebase Auth state
│   │   └── SiteDataContext.jsx       # Live API data loader with bundled local fallback
│   ├── data/                         # Preserved company.js, services.js, commodities.js (fallback data)
│   ├── pages/
│   │   ├── Home.jsx, About.jsx, Commodities.jsx (Our Products), ProductDetails.jsx,
│   │   ├── Services.jsx, ServiceDetails.jsx, RequestQuote.jsx, Contact.jsx,
│   │   ├── PrivacyPolicy.jsx, TermsOfUse.jsx, NotFound.jsx
│   │   └── admin/AdminLogin.jsx, AdminDashboard.jsx
│   ├── routes/AppRoutes.jsx
│   ├── services/                     # firebase.js, api.js, storage.js
│   ├── styles/                       # tailwind.css + preserved variables/global/components/pages CSS
│   └── utils/                        # validation.js, usePageTitle.js, whatsapp.js
├── backend/                          # Separate Node.js + Express.js + Firebase Admin SDK server
│   ├── package.json
│   ├── .env.example
│   ├── server.js
│   └── src/
│       ├── app.js
│       ├── config/                   # env.js, firebaseAdmin.js
│       ├── middleware/               # auth.js, validate.js, errorHandler.js
│       ├── routes/                   # products, services, categories, enquiries, quotes, siteContent, admin
│       ├── services/                 # auditService.js, referenceService.js
│       ├── validators/               # schemas.js
│       ├── utils/                    # errors.js, sanitize.js
│       ├── scripts/                  # seedCompanyData.js, setAdminClaim.js
│       └── tests/                    # backend.test.js
├── firebase/
│   ├── firebase.json
│   ├── firestore.rules
│   ├── firestore.indexes.json
│   └── storage.rules
└── docs/                             # Complete 10-document technical suite
```

---

## 3. Graceful Local Preview Behaviour

When `backend/.env` or frontend `.env` Firebase keys are not yet configured locally:
- Public pages render cleanly using bundled MUKSAFAL fallback data (`src/data/company.js`, `src/data/commodities.js`, `src/data/services.js`) so the site never crashes.
- Enquiry and quotation forms clearly inform the visitor if the backend/Firebase service is unavailable rather than fabricating a stored submission or fake reference number.
- Once Firebase credentials are added to `.env` and `backend/.env`, all catalog reads, enquiries, quotation requests, image uploads, and admin CMS mutations run live against Cloud Firestore and Firebase Storage.
