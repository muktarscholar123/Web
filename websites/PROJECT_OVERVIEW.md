# MUKSAFAL Agric & Trading — Project Overview

**Version:** 3.0  
**Date:** 16 December 2026  
**Platform Scope:** MUKSAFAL Agric & Trading Company Website + Private Administrator Dashboard  
**Stack:** React.js, Vite, Tailwind CSS, React Router, Lucide React | Node.js, Express.js | Firebase (Auth, Firestore, Storage, Admin SDK)

---

## 1. Executive Summary

The **MUKSAFAL Agric & Trading Website** is a professional corporate website designed to showcase and promote the agricultural products sold by MUKSAFAL Agric & Trading and the agricultural services provided by the company.

It is **strictly a company showcase and enquiry website**—not an open marketplace or e-commerce store.

### Core Objectives
1. Introduce **MUKSAFAL Agric & Trading** and build trust and credibility with commercial buyers, partners, and prospective clients.
2. Present MUKSAFAL's agricultural products with descriptions, photography, categories, specifications, and availability status.
3. Showcase MUKSAFAL's agricultural services with detailed explanations, imagery, and service scope.
4. Enable visitors to browse, search, inspect product/service details, submit enquiries, request quotations, and contact MUKSAFAL via phone, email, or WhatsApp.
5. Provide a simple, secure **private administrator dashboard** for authorised MUKSAFAL staff to manage products, services, enquiries, and basic company website content.

---

## 2. Explicit Scope Boundaries

The following marketplace and e-commerce features are **explicitly excluded**:
- No public user or seller registration
- No third-party seller accounts or buyer/seller marketplace roles
- No customer-generated product listings or public seller dashboards
- No customer accounts, customer dashboards, favourites, ratings, or marketplace moderation queues
- No shopping cart, online checkout, or payment processing

---

## 3. Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend** | React.js, Vite, Tailwind CSS, React Router, Lucide React | Responsive corporate website + private admin dashboard |
| **Backend** | Node.js, Express.js | Separate REST API for public catalog/enquiries and admin management |
| **Backend Privilege Layer** | Firebase Admin SDK | Verifies admin Firebase ID tokens and executes privileged Firestore/Storage operations |
| **Authentication** | Firebase Authentication | Private login exclusively for authorised MUKSAFAL staff administrators |
| **Database** | Cloud Firestore | Stores `products`, `services`, `enquiries`, `siteContent`, and `adminLogs` |
| **Media Storage** | Firebase Storage | Stores admin-uploaded product images and service images |
| **Security Enforcement** | Firestore & Storage Security Rules + Express Admin Middleware | Defence-in-depth access control |

---

## 4. Public Website Pages & Private Admin Area

### Public Pages (8)
1. **Home** (`/`)
2. **About Us** (`/about`)
3. **Our Products** (`/products`, with `/commodities` alias for backwards compatibility)
4. **Product Details** (`/products/:slug`)
5. **Our Services** (`/services`)
6. **Service Details** (`/services/:slug`)
7. **Request a Quote** (`/request-a-quote`)
8. **Contact Us** (`/contact`)

### Private Administrator Area
- **Admin Login** (`/admin/login`) — Firebase Authentication sign-in for authorised staff only.
- **Administrator Dashboard** (`/admin`) — Manage products, product availability, services, customer enquiries/quote requests, and basic company website content.

---

## 5. Documentation Index

| File | Purpose |
|---|---|
| `PROJECT_OVERVIEW.md` | Company website vision, scope boundaries, and technology stack |
| `SOFTWARE_REQUIREMENTS_SPECIFICATION.md` | Complete functional, admin, security, and non-functional requirements |
| `SYSTEM_ARCHITECTURE.md` | Frontend, separate Node.js/Express backend, and Firebase architecture |
| `DATABASE_DESIGN.md` | Cloud Firestore collections (`products`, `services`, `enquiries`, `siteContent`, `adminLogs`) |
| `ADMIN_DASHBOARD_SPECIFICATION.md` | Private staff dashboard workflows for products, services, enquiries, and site content |
| `AUTHENTICATION_AND_SECURITY.md` | Admin-only Firebase Auth, token verification, Firestore & Storage Security Rules |
| `API_AND_BACKEND_DESIGN.md` | Express.js REST API endpoints, validation, sanitisation, and error responses |
| `UI_UX_GUIDELINES.md` | Brand palette, typography, Tailwind integration, and corporate UI standards |
| `DEPLOYMENT_GUIDE.md` | Local setup, environment variables, rules deployment, and hosting guide |
