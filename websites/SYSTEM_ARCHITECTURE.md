# System Architecture

**Project:** MUKSAFAL Agric & Trading Platform  
**Version:** 2.0  
**Date:** 16 December 2026

---

## 1. Architectural Overview

The platform follows a clean **three-tier decoupled architecture** combining:
1. **React + Vite + Tailwind CSS Frontend (SPA)** — Renders the preserved MUKSAFAL corporate website and the integrated Open Agricultural Marketplace.
2. **Separate Node.js + Express.js REST API (`backend/`)** — Handles input validation, business rules, immediate listing publication, enquiry processing, reporting, notifications, and privileged moderation using the **Firebase Admin SDK**.
3. **Firebase Managed Services** — Provides Authentication, Cloud Firestore, Firebase Storage, and declarative Security Rules.

```text
+-------------------------------------------------------------------+
|                     Browser (Mobile / Desktop)                    |
|                                                                   |
|  React.js + Vite + Tailwind CSS + React Router + Lucide React     |
|  +-----------------------------+  +----------------------------+  |
|  | Corporate Website (Phase 1) |  | Open Marketplace (Phase 2) |  |
|  | Home, About, Services,      |  | Browse, Listing Details,   |  |
|  | Commodities, Quote, Contact |  | Publish, Seller Dashboard, |  |
|  +-----------------------------+  | Favourites, Admin Panel    |  |
|                                   +----------------------------+  |
|                |                                  |               |
|    Firebase Web SDK (Auth +            HTTPS REST (Bearer Firebase|
|    Validated Storage Uploads)          ID Token)                  |
+----------------|----------------------------------|---------------+
                 |                                  |
                 v                                  v
+--------------------------------+   +------------------------------+
|       Firebase Platform        |   |   Separate Backend Server    |
|                                |   |   (backend/ — Node.js +      |
|  - Firebase Authentication     |<--|    Express.js)               |
|  - Cloud Firestore (8 colls)   |   |  - verifyFirebaseToken mw    |
|  - Firebase Storage            |   |  - requireAdmin mw           |
|  - Firestore Security Rules    |   |  - Schema validation & XSS   |
|  - Storage Security Rules      |   |    sanitisation              |
|                                |   |  - Firebase Admin SDK        |
+--------------------------------+   +------------------------------+
```

---

## 2. Responsibility Boundaries

### 2.1 Frontend (React + Vite + Tailwind CSS)
- Renders corporate pages and marketplace views cleanly with shared layout components.
- Uses **Firebase Web SDK** solely for:
  - User sign-up, sign-in, sign-out, and password reset (`firebase/auth`).
  - Obtaining fresh Firebase ID tokens (`user.getIdToken()`) to attach as `Authorization: Bearer <token>` on Express API requests.
  - Uploading validated images directly to user-scoped Firebase Storage paths (`listings/{uid}/...`, `profiles/{uid}/...`) guarded by Storage Security Rules (or via backend-validated media metadata).
- Communicates with the Express REST API for all marketplace mutations and protected reads so server-side validation, sanitisation, ownership checks, notifications, and audit logging are consistently enforced.

### 2.2 Separate Backend Application (`backend/` — Node.js + Express.js)
- Runs independently of the Vite dev/static server with its own `package.json`, `.env`, middleware, controllers, validators, and services.
- Initialises **Firebase Admin SDK** using server-side environment credentials (never exposed to the client).
- Enforces:
  - Firebase ID token verification on every protected route.
  - Role resolution exclusively from verified token custom claims and Firestore `users/{uid}` records.
  - Listing creation directly to `status: "active"` (immediate open publication).
  - Ownership checks for editing, deactivating, reactivating, and deleting listings.
  - Automatic notification creation on enquiries and moderation actions.
  - Immutable `adminLogs` audit trails for all moderator decisions.

### 2.3 Firebase Services
- **Firebase Authentication:** Identity provider issuing short-lived signed JWT ID tokens.
- **Cloud Firestore:** Primary persistent store for all 8 collections (`users`, `categories`, `listings`, `enquiries`, `favourites`, `reports`, `notifications`, `adminLogs`).
- **Firebase Storage:** Object store for product images, service images, and profile avatars.
- **Firestore & Storage Security Rules:** Defence-in-depth rules guaranteeing that even direct client SDK access cannot read private data, tamper with another user's records, spoof admin roles, or upload disallowed files.

---

## 3. Proposed Repository Directory Layout

```text
muksafal-platform/
├── index.html                        # Existing frontend HTML entry
├── package.json                      # Frontend dependencies (adds tailwindcss, firebase)
├── vite.config.js                    # Vite config (Tailwind plugin + optional /api proxy)
├── public/                           # Existing favicon & 12 agricultural images
├── src/
│   ├── components/
│   │   ├── layout/                   # Existing Header, Footer, Layout, PageContainer
│   │   ├── common/                   # Existing Button, PageHeading, FormField, ScrollToTop
│   │   ├── home/                     # Existing HeroSection, ServiceCard, etc.
│   │   ├── commodities/              # Existing corporate sample catalogue components
│   │   ├── forms/                    # Existing Quote & Contact forms
│   │   ├── auth/                     # NEW: ProtectedRoute, AdminRoute, AuthFormCard
│   │   └── marketplace/              # NEW: ListingCard, ListingFilters, ImageUploader, EnquiryModal, ReportModal
│   ├── context/
│   │   └── AuthContext.jsx           # NEW: Firebase Auth state + profile sync
│   ├── data/                         # Existing company.js, services.js, commodities.js
│   ├── pages/
│   │   ├── Home.jsx ... Contact.jsx  # Existing corporate pages (preserved)
│   │   ├── auth/                     # NEW: Login.jsx, Register.jsx, Profile.jsx
│   │   ├── marketplace/              # NEW: Marketplace.jsx, ListingDetail.jsx, CreateListing.jsx, EditListing.jsx, SellerDashboard.jsx, Favourites.jsx, Notifications.jsx
│   │   └── admin/                    # NEW: AdminModeration.jsx
│   ├── routes/
│   │   └── AppRoutes.jsx             # Extended with marketplace, auth, and admin routes
│   ├── services/
│   │   ├── firebase.js               # NEW: Firebase Web SDK initialisation (public env vars only)
│   │   ├── api.js                    # NEW: Fetch wrapper attaching Firebase ID token
│   │   └── storage.js                # NEW: Client-side file validation + Storage upload helper
│   ├── styles/                       # Existing CSS tokens + Tailwind CSS entry
│   └── utils/                        # Existing validation.js, usePageTitle.js + whatsapp.js
│
├── backend/                          # NEW: Separate Node.js + Express.js application
│   ├── package.json
│   ├── .env.example
│   └── src/
│       ├── index.js                  # Server bootstrap
│       ├── app.js                    # Express app, Helmet, CORS, rate limiting, routes, error handler
│       ├── config/
│       │   ├── env.js                # Validated environment configuration
│       │   └── firebaseAdmin.js      # Firebase Admin SDK initialisation
│       ├── middleware/
│       │   ├── auth.js               # verifyToken, optionalAuth, requireAdmin
│       │   ├── validate.js           # Request payload validation & sanitisation middleware
│       │   └── errorHandler.js       # Centralised structured error responses
│       ├── routes/                   # auth/users, categories, listings, enquiries, favourites, reports, notifications, admin
│       ├── controllers/              # Route handlers delegating to services
│       ├── services/                 # Firestore & Storage Admin operations
│       ├── validators/               # Strict input schemas per resource
│       └── scripts/
│           ├── seedCategories.js     # Initial agricultural categories seeder
│           └── setAdminClaim.js      # CLI helper to grant/revoke admin custom claim safely
│
└── firebase/                         # NEW: Firebase configuration & declarative security rules
    ├── firebase.json
    ├── firestore.rules
    ├── firestore.indexes.json
    └── storage.rules
```

---

## 4. Data Flow Examples

### 4.1 Publishing a Listing (Immediate Public Visibility)
1. Authenticated seller uploads up to 6 validated images to Firebase Storage under `listings/{uid}/{listingId}/{filename}`.
2. Frontend submits listing metadata + Storage download URLs to `POST /api/listings` with `Authorization: Bearer <idToken>`.
3. Express `verifyToken` validates the JWT using Firebase Admin SDK and extracts `req.user.uid` (ignoring any `sellerId` sent in body).
4. Express validates & sanitises title, category, type (`product` | `service`), price, unit, location, and image URLs (verifying URLs belong to the configured Firebase Storage bucket).
5. Backend writes the document to Firestore `listings` with `sellerId: req.user.uid` and `status: "active"`.
6. Listing is immediately visible on `/marketplace` to all guests and buyers.

### 4.2 Post-Publication Admin Moderation
1. User clicks **Report Listing** -> `POST /api/reports` stores a report document in `reports`.
2. Administrator signs in and opens `/admin` -> `GET /api/admin/reports` (guarded by `verifyToken` + `requireAdmin`).
3. Administrator suspends a fraudulent listing -> `PATCH /api/admin/listings/:id/moderate` updates `listings/{id}.status = "suspended"`, writes an audit entry in `adminLogs`, resolves associated `reports`, and creates a `notifications` entry for the seller.
