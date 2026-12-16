# API and Backend Design (Node.js + Express.js + Firebase Admin SDK)

**Project:** MUKSAFAL Agric & Trading Platform  
**Version:** 2.0  
**Date:** 16 December 2026  
**Base URL:** `/api` (e.g., `http://localhost:5000/api`)

---

## 1. Backend Application Architecture

The backend is a standalone Node.js + Express.js application located in `backend/`.

### Core Dependencies
- `express` — HTTP routing and middleware pipeline
- `firebase-admin` — Firebase Authentication verification, Firestore, and Storage admin operations
- `helmet` — HTTP security headers
- `cors` — Origin allow-listing
- `express-rate-limit` — Abuse protection
- `zod` — Strict runtime schema validation and input coercion
- `dotenv` — Environment configuration loading

### Standardised Response Envelope

**Success:**
```json
{
  "success": true,
  "data": {},
  "meta": { "count": 20, "nextCursor": null }
}
```

**Error:**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "One or more fields are invalid.",
    "details": [{ "field": "price", "message": "Price must be a positive number." }]
  }
}
```

---

## 2. REST API Endpoint Catalogue

### 2.1 Health Check
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/health` | Public | Returns service uptime and status (no secrets exposed) |

### 2.2 Users & Profiles
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/users/profile/init` | Verified User | Idempotently initialises `users/{uid}` after Firebase registration (always sets `role: "user"`, `accountStatus: "active"`) |
| `GET` | `/api/users/me` | Verified User | Returns the authenticated user's full profile + verified role |
| `PATCH` | `/api/users/me` | Verified User | Updates allowed profile fields (`displayName`, `businessName`, `phone`, `whatsappNumber`, `location`, `bio`, `photoURL`) |
| `GET` | `/api/users/:uid/public` | Public | Returns safe public seller summary only (`displayName`, `businessName`, `location`, `photoURL`, `whatsappNumber`) |

### 2.3 Categories
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/categories` | Public | Lists active agricultural product & service categories sorted by `sortOrder` |

### 2.4 Marketplace Listings (Open Publishing)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/listings` | Public | Lists `status == "active"` listings with query filters: `type`, `categoryId`, `q`, `state`, `sort` (`newest`, `price_asc`, `price_desc`), `limit`, `cursor` |
| `GET` | `/api/listings/mine` | Verified User | Lists all listings owned by `req.user.uid` (active, inactive, suspended) |
| `GET` | `/api/listings/:id` | Optional Auth | Returns active listing publicly, or non-active listing only to its owner or verified admin |
| `POST` | `/api/listings` | Verified Active User | Validates & sanitises listing payload, sets `sellerId = req.user.uid` and `status = "active"` (immediately published publicly) |
| `PATCH` | `/api/listings/:id` | Owner Only | Edits allowed listing fields (rejects edits on another user's listing or removed listing) |
| `PATCH` | `/api/listings/:id/status` | Owner Only | Toggles own listing between `active` and `inactive` (blocks seller from reactivating an admin-`suspended` listing) |
| `DELETE` | `/api/listings/:id` | Owner Only | Deletes own listing document and cleans up associated Storage objects |

### 2.5 Buyer–Seller Enquiries
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/enquiries` | Optional Auth | Creates an enquiry on an active listing, increments `enquiriesCount`, and writes a seller `notifications` document |
| `GET` | `/api/enquiries/received` | Verified User | Returns enquiries received for `req.user.uid`'s listings |
| `GET` | `/api/enquiries/sent` | Verified User | Returns enquiries submitted by `req.user.uid` |
| `PATCH` | `/api/enquiries/:id/status` | Listing Seller Only | Updates enquiry status (`read`, `replied`, `closed`) |

### 2.6 Favourites
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/favourites` | Verified User | Returns `req.user.uid`'s saved listings |
| `POST` | `/api/favourites/:listingId` | Verified User | Bookmarks an active listing (`favourites/{uid}_{listingId}`) |
| `DELETE` | `/api/favourites/:listingId` | Verified User | Removes listing from user's favourites |

### 2.7 Post-Publication Content Reporting
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/reports` | Verified Active User | Submits a report against a published listing (`reason`, `details`); prevents duplicate open reports by the same user on the same listing |

### 2.8 Notifications
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/notifications` | Verified User | Returns user's notifications plus `unreadCount` |
| `PATCH` | `/api/notifications/:id/read` | Owner Only | Marks a single notification read |
| `PATCH` | `/api/notifications/read-all` | Verified User | Marks all unread notifications for `req.user.uid` as read |

### 2.9 Administrator Moderation (`/api/admin/*`)
All endpoints below require **both** `verifyToken` and `requireAdmin`. Every mutating endpoint writes an immutable audit entry to `adminLogs`.

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/admin/overview` | Admin | Summary counts (active listings, open reports, suspended listings, users) |
| `GET` | `/api/admin/reports` | Admin | Lists user reports filterable by `status` |
| `PATCH` | `/api/admin/reports/:id` | Admin | Updates report status (`under_review`, `resolved`, `dismissed`) with `resolutionNote` |
| `GET` | `/api/admin/listings` | Admin | Lists all listings across statuses for post-publication moderation |
| `PATCH` | `/api/admin/listings/:id/moderate` | Admin | Sets listing `status` (`suspended`, `removed`, `active`) with mandatory `reason`, writes `adminLogs`, and notifies the seller |
| `PATCH` | `/api/admin/users/:uid/status` | Admin | Sets user `accountStatus` (`suspended`, `active`) with mandatory `reason` and writes `adminLogs` |
| `POST` | `/api/admin/categories` | Admin | Creates a marketplace category and logs to `adminLogs` |
| `PATCH` | `/api/admin/categories/:id` | Admin | Updates or toggles a category and logs to `adminLogs` |
| `GET` | `/api/admin/logs` | Admin | Reads chronological moderation audit records from `adminLogs` |

---

## 3. Input Validation & Sanitisation Rules

- **String sanitisation:** Trim whitespace, strip HTML tags (`<[^>]*>`), normalise internal whitespace, and enforce explicit min/max lengths via Zod.
- **Phone / WhatsApp sanitisation:** Strip non-digit characters (preserving optional leading `+`), require 7–15 digits.
- **Image payload validation:** Accept max 6 images per listing; validate `url` starts with the configured Firebase Storage host and `path` belongs strictly to `listings/{req.user.uid}/...` (or `profiles/{req.user.uid}/...` for avatars).
- **Ownership verification:** Every single-resource mutation fetches the existing Firestore document first and compares `doc.sellerId === req.user.uid` (or `doc.userId === req.user.uid`), returning `403 Forbidden` on mismatch.
