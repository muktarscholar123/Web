# Software Requirements Specification (SRS)

**Project:** MUKSAFAL Agric & Trading Website & Open Agricultural Marketplace  
**Version:** 2.0  
**Date:** 16 December 2026  
**Stack:** React.js + Vite + Tailwind CSS | Node.js + Express.js | Firebase (Auth, Firestore, Storage, Admin SDK)

---

## 1. Introduction

### 1.1 Purpose
This specification defines the complete functional, security, data, and non-functional requirements for the integrated MUKSAFAL Agric & Trading platform: the existing public corporate website plus the open agricultural marketplace powered by Node.js, Express.js, and Firebase.

### 1.2 Scope
- **Preserved Corporate Website:** Home (`/`), About (`/about`), Services (`/services`), Commodities (`/commodities`), Request a Quote (`/request-a-quote`), and Contact (`/contact`).
- **Integrated Open Marketplace:** Public listing discovery, listing detail pages, seller self-publishing (products and agricultural services), seller listing management dashboard, buyer enquiries & WhatsApp handoff, saved favourites, content reporting, user notifications, profile management, and post-publication admin moderation.
- **Separate Backend Service:** Standalone Node.js + Express.js REST API using Firebase Admin SDK for token verification, input validation, business rules, and privileged operations.

### 1.3 Out of Scope (Current Release)
- Online payment processing, escrow, or checkout gateways.
- Automated third-party logistics tracking or live carrier rate calculation.
- Real-time WebSocket chat (buyer–seller communication uses structured enquiries and optional WhatsApp links).

---

## 2. Functional Requirements

### 2.1 Preserved Corporate Website Requirements
- **FR-CORP-01:** Maintain all six existing corporate routes, navigation links, mobile menu, and footer links without regressions.
- **FR-CORP-02:** Retain MUKSAFAL Agric & Trading brand identity (`#1B4332`, `#2D6A4F`, `#E9C46A`, `#F8F9FA`) and clearly marked placeholders for unconfirmed company facts.
- **FR-CORP-03:** Integrate Marketplace navigation links and authentication controls cleanly into the shared Header and Footer.

### 2.2 Authentication & User Accounts
- **FR-AUTH-01:** Users can register with email, password, full name, and optional phone/WhatsApp number via Firebase Authentication.
- **FR-AUTH-02:** Upon registration, the backend creates/initialises the corresponding `users/{uid}` profile document in Cloud Firestore with default role `user` (never accepting client-supplied admin roles).
- **FR-AUTH-03:** Users can sign in, sign out, and request password reset emails via Firebase Authentication.
- **FR-AUTH-04:** Authenticated users can view and update their own profile details (display name, business name, phone/WhatsApp number, location, bio) and upload a validated profile picture to Firebase Storage.

### 2.3 Open Marketplace Publishing & Discovery
- **FR-MKT-01 (Guest Browsing):** Unauthenticated visitors can browse, search, filter, and sort all active (`status == "active"`) marketplace listings without creating an account.
- **FR-MKT-02 (Search & Filtering):** Visitors can filter listings by listing type (`product` or `service`), category, keyword search, location, and sort order (newest, price low-to-high, price high-to-low).
- **FR-MKT-03 (Immediate Publication):** Any authenticated user can create a new agricultural product or service listing. Valid listings are stored with `status: "active"` and become publicly visible immediately without administrator pre-approval.
- **FR-MKT-04 (Listing Media):** Sellers can upload product or service images to Firebase Storage subject to strict MIME type (`image/jpeg`, `image/png`, `image/webp`) and file size (max 5 MB per image, max 6 images per listing) restrictions.
- **FR-MKT-05 (Seller Lifecycle Management):** Sellers can view all their own listings and edit details, deactivate (`status: "inactive"`), reactivate (`status: "active"` — unless suspended by an administrator), or permanently delete their own listings and associated images.
- **FR-MKT-06 (Ownership Isolation):** Sellers can never modify, deactivate, or delete listings belonging to another user.

### 2.4 Buyer–Seller Enquiries & WhatsApp Contact
- **FR-ENQ-01:** Buyers (authenticated or guest, with required contact details) can submit an enquiry on any active listing through the Express API.
- **FR-ENQ-02:** Listing detail pages provide a formatted WhatsApp click-to-chat action (`https://wa.me/...`) when the seller has provided a WhatsApp-enabled phone number, prefilled with the listing title.
- **FR-ENQ-03:** Submitting an enquiry creates a record in `enquiries` and generates a notification in `notifications` for the seller.
- **FR-ENQ-04:** Users can view only enquiries they sent or enquiries received for their own listings.

### 2.5 Favourites, Reporting & Notifications
- **FR-FAV-01:** Authenticated users can save and remove active listings in their personal `favourites` collection and view them in a dedicated Saved Listings section.
- **FR-REP-01:** Any authenticated user can report a published listing for fraud, prohibited agricultural items, spam, or misleading details, creating a document in `reports`.
- **FR-NOTIF-01:** Authenticated users receive in-app notifications (`notifications`) for incoming enquiries and moderation actions on their listings, and can mark notifications as read.

### 2.6 Post-Publication Administration & Moderation
- **FR-ADM-01:** Only users with verified server-side administrator privileges (Firebase Auth custom claim `admin === true` corroborated by Firestore `users/{uid}.role === "admin"`) can access `/api/admin/*` routes and the Admin Moderation UI.
- **FR-ADM-02:** Administrators can view open reports, inspect reported or active listings, suspend/remove fraudulent or prohibited listings (`status: "suspended"` or `"removed"`), restore mistakenly suspended listings, manage marketplace `categories`, and suspend abusive user accounts.
- **FR-ADM-03:** Every administrative moderation action automatically records an immutable audit document in `adminLogs` with actor UID, action type, target resource, reason, and server timestamp.
- **FR-ADM-04:** Sellers cannot self-reactivate a listing whose status is `"suspended"` by an administrator.

---

## 3. Non-Functional Requirements

- **NFR-01 (Security):** All protected backend routes verify Firebase ID tokens via `admin.auth().verifyIdToken()`. Firebase service account credentials exist solely in backend environment variables and are never committed or shipped to frontend code.
- **NFR-02 (Validation & Sanitisation):** All Express endpoints validate request schemas, strip unexpected fields, sanitise strings against injection/XSS payloads, and return consistent structured JSON errors.
- **NFR-03 (Responsiveness):** All corporate and marketplace pages work smoothly from `320px` mobile screens through `1440px+` desktop displays with zero horizontal overflow.
- **NFR-04 (Accessibility):** Semantic HTML landmarks, WCAG 2.1 AA contrast, keyboard operability, labelled form inputs, visible focus rings, and `prefers-reduced-motion` support.
- **NFR-05 (Maintainability):** Clear separation between frontend UI, API client layer, Express controllers/services/middleware, and Firestore/Storage security rules.
- **NFR-06 (Performance):** Cursor-based or paginated Firestore queries, optimised image uploads, lazy-loaded media, and indexed queries for fast category and search filtering.
