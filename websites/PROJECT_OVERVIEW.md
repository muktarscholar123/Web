# MUKSAFAL Agric & Trading — Project Overview

**Version:** 2.0  
**Date:** 16 December 2026  
**Platform Scope:** MUKSAFAL Corporate Website + Open Agricultural Marketplace  
**Stack:** React.js, Vite, Tailwind CSS, Node.js, Express.js, Firebase (Auth, Firestore, Storage, Admin SDK)

---

## 1. Executive Summary

The **MUKSAFAL Agric & Trading Web Platform** combines two unified experiences under one cohesive brand identity:

1. **MUKSAFAL Corporate Website (Phase 1 — Preserved):** Introduces MUKSAFAL Agric & Trading, presents its four core services (Agricultural Sourcing, Bulk Commodity Trading, Supply Chain & Logistics, Quality Control & Export), showcases illustrative commodities, and provides quote and general contact workflows.
2. **Open Agricultural Marketplace (Phase 2 — Integrated):** Extends the existing website into a live, open, multi-user agricultural trading marketplace where any registered and authenticated user can immediately publish agricultural products and services, while buyers can browse freely without an account and connect with sellers via structured enquiries or WhatsApp.

---

## 2. Final Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend Framework** | React.js + Vite | Component-based SPA and fast build tooling |
| **Styling** | Tailwind CSS + existing brand CSS tokens | Responsive utility styling while preserving existing corporate website styles |
| **Routing** | React Router | Client-side navigation across corporate and marketplace routes |
| **Icons** | Lucide React | Consistent, accessible vector iconography |
| **Backend Runtime** | Node.js + Express.js | Separate REST API server for business logic, validation, and privileged actions |
| **Backend Privilege Layer** | Firebase Admin SDK | Server-side Firebase ID token verification, custom claims/role enforcement, moderation, and audit logging |
| **Authentication** | Firebase Authentication | Email/password registration, sign-in, session management, and password reset |
| **Database** | Cloud Firestore | NoSQL document storage for `users`, `categories`, `listings`, `enquiries`, `favourites`, `reports`, `notifications`, and `adminLogs` |
| **Media Storage** | Firebase Storage | Validated uploads for product images, service images, and profile pictures |
| **Security Enforcement** | Firestore & Storage Security Rules + Express Auth Middleware | Defence-in-depth access control at both the Firebase rules layer and backend API layer |

---

## 3. Core Platform Principles

- **Preserve Working Corporate Features:** Existing corporate pages (`/`, `/about`, `/services`, `/commodities`, `/request-a-quote`, `/contact`) and reusable components remain intact and operational.
- **Open Marketplace with Immediate Publishing:** Any registered and authenticated user can publish agricultural product or service listings that appear publicly immediately upon creation—no pre-publication administrator approval gate.
- **Post-Publication Moderation:** Administrators review user-submitted reports and active listings after publication and can suspend, hide, or remove fraudulent or prohibited content with full audit logging (`adminLogs`).
- **Frictionless Buyer Discovery:** Visitors can browse, search, filter, and inspect marketplace listings without creating an account.
- **Zero Trust of Client Claims:** User IDs, roles, and administrator status are never trusted from frontend request bodies; every protected backend endpoint verifies the Firebase ID token and resolves identity and role server-side via Firebase Admin SDK.
- **Content Integrity:** Unconfirmed corporate facts (office address, official phone, email, business hours, company history, mission/vision) remain clearly marked placeholders until approved by MUKSAFAL Agric & Trading.

---

## 4. Target User Roles

| Role | Access Capabilities |
|---|---|
| **Guest Visitor / Buyer** | Browse corporate pages and public marketplace listings, search/filter listings, view seller contact options, send enquiries, or initiate WhatsApp contact. |
| **Registered User (Buyer & Seller)** | Everything a guest can do, plus publish agricultural product/service listings immediately, edit/deactivate/reactivate/delete own listings, manage profile & avatar, save favourites, submit reports, view own sent/received enquiries, and read personal notifications. |
| **Administrator** | Verified server-side via Firebase Admin custom claims (`admin: true`) and Firestore role record. Moderates published listings post-publication, reviews reports, manages categories, suspends/restores violating listings or accounts, and records every moderation decision in `adminLogs`. |

---

## 5. Documentation Suite Index

| Document | Description |
|---|---|
| `PROJECT_OVERVIEW.md` | Platform vision, stack decisions, roles, and documentation map |
| `SOFTWARE_REQUIREMENTS_SPECIFICATION.md` | Complete functional and non-functional requirements |
| `SYSTEM_ARCHITECTURE.md` | Frontend, Express backend, and Firebase integration architecture |
| `DATABASE_DESIGN.md` | Cloud Firestore collections, schemas, indexes, and relationships |
| `MARKETPLACE_MODULES.md` | Detailed open marketplace workflows and module specifications |
| `AUTHENTICATION_AND_SECURITY.md` | Firebase Auth, ID token verification, RBAC, and Firestore/Storage rules |
| `API_AND_BACKEND_DESIGN.md` | Separate Node.js/Express REST API routes, validation, and error handling |
| `UI_UX_GUIDELINES.md` | Brand palette, typography, Tailwind integration, and marketplace UX patterns |
| `DEPLOYMENT_GUIDE.md` | Local setup, environment variables, rules deployment, and production hosting |
