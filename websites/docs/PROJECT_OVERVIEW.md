# MUKSAFAL Agric & Trading — Project Overview

**Version:** 3.1  
**Date:** 16 December 2026  
**Project Type:** Official Company Website & Private Staff Administrator Dashboard  
**Stack:** React.js, Vite, Tailwind CSS, React Router, Lucide React | Node.js, Express.js | Firebase (Auth, Firestore, Storage, Admin SDK)

---

## 1. Business Purpose

The **MUKSAFAL Agric & Trading** website is the official online presence for MUKSAFAL Agric & Trading—an agricultural business that showcases and sells its own agricultural products and provides agricultural and trading services.

### Core Objectives
1. Present MUKSAFAL Agric & Trading clearly and build trust with prospective customers and business partners.
2. Showcase MUKSAFAL's agricultural products with photography, categories, specifications, packaging details, and availability status.
3. Present MUKSAFAL's agricultural services with clear descriptions, service process, benefits, and coverage details.
4. Enable prospective customers to browse, search, view detail pages, submit enquiries, request quotations (with unique reference numbers), and reach MUKSAFAL by phone, email, or WhatsApp.
5. Equip authorised MUKSAFAL staff with a simple, secure **private administrator dashboard** to manage products, services, categories, enquiries, quotation requests, and company website content without editing source code.

---

## 2. Non-Marketplace Business Boundary

This website is **strictly a single-company corporate website**—NOT an online marketplace or e-commerce store:
- No third-party sellers or public seller registration.
- No customer accounts, customer logins, or customer dashboards.
- No shopping cart, checkout flow, online payment gateway, or order management system.
- No marketplace listings, ratings, favourites, or moderation queues.

---

## 3. Technology Stack

| Layer | Technology | Role |
|---|---|---|
| **Frontend** | React.js, Vite, Tailwind CSS, React Router, Lucide React | Responsive corporate website (8 main pages + legal pages) and private admin dashboard |
| **Backend** | Node.js, Express.js | Standalone REST API (`backend/`) for catalog, enquiries, quotation requests, and admin CRUD |
| **Backend Security** | Firebase Admin SDK | Server-side Firebase ID token verification, administrator role enforcement, Firestore & Storage admin operations |
| **Authentication** | Firebase Authentication | Exclusive login for authorised MUKSAFAL administrators (no customer registration) |
| **Database** | Cloud Firestore | 9 structured collections (`products`, `productCategories`, `services`, `serviceCategories`, `enquiries`, `quoteRequests`, `administrators`, `adminLogs`, `siteContent`) |
| **Media Storage** | Firebase Storage | Validated uploads for product images, service images, and company media |

---

## 4. Documentation Map (`docs/`)

1. `PROJECT_OVERVIEW.md` — Business purpose, boundaries, and technology stack
2. `SOFTWARE_REQUIREMENTS_SPECIFICATION.md` — Complete functional, admin, security, and SEO requirements
3. `SYSTEM_ARCHITECTURE.md` — Frontend, Express backend, and Firebase integration architecture
4. `DATABASE_DESIGN.md` — Cloud Firestore schemas and indexes for all 9 collections
5. `WEBSITE_MODULES.md` — Public company website pages, navigation, search, enquiries, and WhatsApp
6. `ADMINISTRATOR_MODULE.md` — Private staff dashboard sidebar, workflows, and CMS controls
7. `AUTHENTICATION_AND_SECURITY.md` — Admin-only Firebase Auth, RBAC, and Firestore & Storage Security Rules
8. `API_AND_BACKEND_DESIGN.md` — Express REST API routes, Zod validation, rate limiting, and error handling
9. `UI_UX_GUIDELINES.md` — Corporate agricultural identity, colour tokens, typography, and accessibility
10. `DEPLOYMENT_GUIDE.md` — Local setup, Firebase configuration, environment variables, and production deployment
