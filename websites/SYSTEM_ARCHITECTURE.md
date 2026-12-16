# System Architecture

**Project:** MUKSAFAL Agric & Trading Company Website  
**Version:** 3.0  
**Date:** 16 December 2026

---

## 1. High-Level Architecture

The platform is a streamlined **corporate showcase website + private staff CMS/admin dashboard** built on three cleanly separated layers:

```text
+-------------------------------------------------------------------+
|                   Browser (Mobile / Tablet / Desktop)             |
|   React.js + Vite + Tailwind CSS + React Router + Lucide React    |
|  +-----------------------------+  +----------------------------+  |
|  | Public Company Website (8)  |  | Private Admin Area         |  |
|  | Home, About, Products,      |  | /admin/login               |  |
|  | Product Details, Services,  |  | /admin (Products, Services,|  |
|  | Service Details, Quote,     |  | Enquiries, Site Content)   |  |
|  | Contact                     |  +----------------------------+  |
|  +-----------------------------+                 |                |
|                |                   Firebase Auth (Admin Sign-In)  |
|     Public HTTPS REST API          + Admin Storage Uploads        |
|                |                   + Bearer Firebase ID Token     |
+----------------|---------------------------------|----------------+
                 v                                 v
+-----------------------------------+   +---------------------------+
|    Separate Backend Server        |   |     Firebase Platform     |
|    (backend/ — Node.js + Express) |   |                           |
|  - Public read endpoints          |-->| - Firebase Authentication |
|  - Validated enquiry intake       |   |   (Admin staff only)      |
|  - verifyAdminToken middleware    |   | - Cloud Firestore         |
|  - Zod validation & sanitisation  |   |   (products, services,    |
|  - Firebase Admin SDK             |   |    enquiries, siteContent,|
|  - Helmet, CORS, Rate Limiting    |   |    adminLogs)             |
+-----------------------------------+   | - Firebase Storage        |
                                        |   (products/, services/)  |
                                        | - Security Rules          |
                                        +---------------------------+
```

---

## 2. Responsibility Separation

### 2.1 Frontend (React + Vite + Tailwind CSS)
- Renders all 8 public company pages cleanly using the preserved MUKSAFAL brand tokens (`#1B4332`, `#2D6A4F`, `#E9C46A`, `#F8F9FA`) and existing corporate components, augmented with Tailwind CSS for new detail views and the private admin dashboard.
- Fetches published products, services, and company content from the Express REST API (with automatic graceful fallback to local bundled data when the backend/Firebase is unconfigured in local preview).
- Submits customer product enquiries, service enquiries, quote requests, and general contact messages to `POST /api/enquiries`.
- Uses Firebase Web SDK (`firebase/auth`, `firebase/storage`) **solely for authorised administrator sign-in and admin image uploads**.

### 2.2 Separate Backend Application (`backend/` — Node.js + Express.js)
- Independent Node.js + Express service with its own `package.json`, `.env`, middleware, routes, validators, and Firebase Admin SDK bootstrap.
- Serves public read endpoints (`/api/products`, `/api/services`, `/api/site-content`) and rate-limited public enquiry intake (`POST /api/enquiries`).
- Protects all `/api/admin/*` endpoints with `verifyAdminToken` (verifies Firebase ID token signature & revocation via Firebase Admin SDK and checks `decodedToken.admin === true`).
- Logs administrative mutations to `adminLogs` for accountability.

### 2.3 Firebase Managed Services
- **Firebase Authentication:** Staff admin sign-in only (no public registration UI or endpoint).
- **Cloud Firestore:** Stores `products`, `services`, `enquiries`, `siteContent`, and `adminLogs`.
- **Firebase Storage:** Stores validated product images (`products/{slugOrId}/...`) and service images (`services/{slugOrId}/...`).
- **Security Rules:** Enforces least privilege so unauthenticated clients can only read published company catalog/content and can never read customer enquiries or upload/modify assets.

---

## 3. Target Repository Layout

```text
muksafal-website/
├── index.html
├── package.json                      # React, Vite, React Router, Lucide, Tailwind CSS, Firebase Web SDK
├── vite.config.js                    # Vite + Tailwind v4 plugin + /api dev proxy
├── .env.example                      # Public VITE_FIREBASE_* & VITE_API_BASE_URL template
├── public/
│   ├── favicon.svg
│   └── images/                       # Existing 12 optimised agricultural photos (preserved)
├── src/
│   ├── components/
│   │   ├── layout/                   # Preserved Header, Footer, Layout, PageContainer
│   │   ├── common/                   # Preserved Button, PageHeading, FormField, ScrollToTop
│   │   ├── home/                     # Preserved HeroSection, ServiceCard, FeaturedCommodityCard, CallToActionSection
│   │   ├── commodities/              # Preserved CommoditySearch, CategoryFilter, CommodityGrid, CommodityCard, EmptyState
│   │   ├── forms/                    # Preserved FormNotice, QuoteRequestForm, ContactForm (+ Product/Service Enquiry form)
│   │   ├── auth/                     # AdminRoute.jsx (staff-only route guard)
│   │   └── admin/                    # AdminLayout, ProductManager, ServiceManager, EnquiryManager, SiteContentManager, ImageUploader
│   ├── context/
│   │   ├── AuthContext.jsx           # Admin-only Firebase Auth state
│   │   └── SiteDataContext.jsx       # Fetches & caches public products, services, and siteContent with local fallback
│   ├── data/                         # Preserved company.js, services.js, commodities.js (fallback & seed source)
│   ├── pages/
│   │   ├── Home.jsx                  # Preserved & connected to live/fallback company data
│   │   ├── About.jsx                 # Preserved & connected to siteContent
│   │   ├── Commodities.jsx           # Preserved / enhanced as Our Products (/products + /commodities alias)
│   │   ├── ProductDetails.jsx        # NEW: Dedicated product details + specs + enquiry/quote/WhatsApp
│   │   ├── Services.jsx              # Preserved & linked to Service Details
│   │   ├── ServiceDetails.jsx        # NEW: Dedicated service details + enquiry/quote/WhatsApp
│   │   ├── RequestQuote.jsx          # Preserved & connected to POST /api/enquiries
│   │   ├── Contact.jsx               # Preserved & connected to siteContent + POST /api/enquiries + WhatsApp
│   │   ├── NotFound.jsx              # Preserved
│   │   └── admin/
│   │       ├── AdminLogin.jsx        # Private staff login
│   │       └── AdminDashboard.jsx    # Products, Services, Enquiries, and Site Content CMS
│   ├── routes/AppRoutes.jsx
│   ├── services/
│   │   ├── firebase.js               # Public Firebase Web SDK config
│   │   ├── api.js                    # Express REST API client
│   │   └── storage.js                # Admin image upload & validation helper
│   ├── styles/                       # Preserved variables/global/components/pages CSS + tailwind.css
│   └── utils/                        # Preserved validation.js, usePageTitle.js + whatsapp.js
│
├── backend/                          # Separate Node.js + Express.js application
│   ├── package.json
│   ├── .env.example
│   └── src/
│       ├── index.js
│       ├── app.js
│       ├── config/                   # env.js, firebaseAdmin.js
│       ├── middleware/               # auth.js (verifyAdminToken), validate.js, errorHandler.js
│       ├── routes/                   # products.routes.js, services.routes.js, siteContent.routes.js, enquiries.routes.js, admin.routes.js
│       ├── services/                 # auditService.js
│       ├── utils/                    # errors.js, sanitize.js
│       ├── validators/               # schemas.js
│       ├── scripts/                  # seedCompanyData.js, setAdminClaim.js
│       └── tests/                    # backend.test.js
│
└── firebase/
    ├── firebase.json
    ├── firestore.rules
    ├── firestore.indexes.json
    └── storage.rules
```
