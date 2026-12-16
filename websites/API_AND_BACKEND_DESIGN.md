# API and Backend Design (Node.js + Express.js + Firebase Admin SDK)

**Project:** MUKSAFAL Agric & Trading Company Website  
**Version:** 3.0  
**Date:** 16 December 2026  
**Base URL:** `/api` (e.g. `http://localhost:5000/api`)

---

## 1. Backend Overview

A clean, standalone **Node.js + Express.js** REST API in `backend/` powered by **Firebase Admin SDK**.

### Response Format
- **Success:** `{ "success": true, "data": ..., "meta": { ... } }`
- **Error:** `{ "success": false, "error": { "code": "...", "message": "...", "details": [...] } }`

---

## 2. Public Endpoints (No Login Required)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Service status and whether Firebase Admin credentials are configured |
| `GET` | `/api/products` | Lists published MUKSAFAL products (`isPublished == true`), filterable by `?category=` and `?q=` |
| `GET` | `/api/products/:idOrSlug` | Returns full product details, specifications, images, and availability for a single published product |
| `GET` | `/api/services` | Lists published MUKSAFAL services (`isPublished == true`) ordered by `sortOrder` |
| `GET` | `/api/services/:idOrSlug` | Returns full service details, highlights, and images for a single published service |
| `GET` | `/api/site-content` | Returns public company profile details (`siteContent/company`: overview, mission, vision, contact details) |
| `POST` | `/api/enquiries` | Rate-limited, Zod-validated submission endpoint for `product`, `service`, `quote`, and `general` customer enquiries stored in Firestore `enquiries` |

---

## 3. Private Administrator Endpoints (`/api/admin/*`)

Every route under `/api/admin/*` requires a valid `Authorization: Bearer <Firebase ID Token>` verified via `admin.auth().verifyIdToken(token, true)` **with** `decodedToken.admin === true`. All mutating routes write an immutable audit entry to `adminLogs`.

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/admin/me` | Verifies the signed-in admin token and returns `{ uid, email, isAdmin: true }` |
| `GET` | `/api/admin/overview` | Summary counts: published/total products, published/total services, new/total enquiries |
| `GET` | `/api/admin/products` | Lists all MUKSAFAL products (published and unpublished) |
| `POST` | `/api/admin/products` | Creates a new MUKSAFAL product |
| `PATCH` | `/api/admin/products/:id` | Edits a product (details, specifications, images, published state, availability) |
| `PATCH` | `/api/admin/products/:id/availability` | Quick update of `availabilityStatus` and `availabilityText` |
| `DELETE` | `/api/admin/products/:id` | Deletes a product and cleans up associated Firebase Storage images |
| `GET` | `/api/admin/services` | Lists all MUKSAFAL services (published and unpublished) |
| `POST` | `/api/admin/services` | Creates a new MUKSAFAL service |
| `PATCH` | `/api/admin/services/:id` | Edits a service |
| `DELETE` | `/api/admin/services/:id` | Deletes a service and cleans up associated Firebase Storage images |
| `GET` | `/api/admin/enquiries` | Lists customer enquiries filterable by `?type=` and `?status=` |
| `PATCH` | `/api/admin/enquiries/:id` | Updates enquiry `status` (`new`, `reviewed`, `responded`, `archived`) and `adminNotes` |
| `GET` | `/api/admin/site-content` | Reads `siteContent/company` |
| `PATCH` | `/api/admin/site-content` | Updates company overview, mission, vision, and official contact details |
| `GET` | `/api/admin/logs` | Lists recent entries in `adminLogs` |

---

## 4. Validation & Sanitisation Rules
- All strings stripped of HTML tags and control characters before saving.
- Quote enquiries require positive numeric `quantity > 0`, valid `unit`, `deliveryLocation`, `fullName`, `email`, and `phone`.
- Product & service image records allow either valid Firebase Storage URLs under `products/` or `services/` or bundled `/images/...` company assets.
- All schemas use `.strict()` so unexpected or spoofed fields are rejected with `400 VALIDATION_ERROR`.
