# API and Backend Design (Node.js + Express.js + Firebase Admin SDK)

**Project:** MUKSAFAL Agric & Trading Official Company Website  
**Version:** 3.1  
**Date:** 16 December 2026  
**Base URL:** `/api` (default local: `http://localhost:5000/api`)

---

## 1. Standard JSON Envelope

- **Success:** `{ "success": true, "data": ..., "meta": { ... } }`
- **Error:** `{ "success": false, "error": { "code": "...", "message": "...", "details": [...] } }`

---

## 2. REST API Route Specification

### Health
| Method | Route | Access | Description |
|---|---|---|---|
| `GET` | `/api/health` | Public | Server health and Firebase configuration status |

### Products (`/api/products`)
| Method | Route | Access | Description |
|---|---|---|---|
| `GET` | `/api/products` | Public (Admin sees all with `?includeUnpublished=true`) | Lists published products; supports `?category=`, `?q=`, `?featured=true`, `?page=`, `?limit=` |
| `GET` | `/api/products/:slug` | Public (Admin sees unpublished) | Fetches single product by `slug` or Firestore document `id` |
| `POST` | `/api/products` | Admin | Creates a product, validates images/specs, logs to `adminLogs` |
| `PUT` | `/api/products/:id` | Admin | Updates a product (including availability, featured, publication status, images) |
| `DELETE` | `/api/products/:id` | Admin | Deletes a product and safely deletes obsolete Firebase Storage images |

### Services (`/api/services`)
| Method | Route | Access | Description |
|---|---|---|---|
| `GET` | `/api/services` | Public (Admin sees all with `?includeUnpublished=true`) | Lists published services; supports `?category=`, `?featured=true` |
| `GET` | `/api/services/:slug` | Public (Admin sees unpublished) | Fetches single service by `slug` or document `id` |
| `POST` | `/api/services` | Admin | Creates a service, logs to `adminLogs` |
| `PUT` | `/api/services/:id` | Admin | Updates a service |
| `DELETE` | `/api/services/:id` | Admin | Deletes a service and cleans up Storage images |

### Categories (`/api/categories`)
| Method | Route | Access | Description |
|---|---|---|---|
| `GET` | `/api/categories` | Public | Returns `{ productCategories, serviceCategories }` (or filtered by `?kind=product|service`) |
| `POST` | `/api/categories` | Admin | Creates a `product` or `service` category (`kind: 'product' | 'service'`) |
| `PUT` | `/api/categories/:id` | Admin | Updates a category (`kind` in body/query) |
| `DELETE` | `/api/categories/:id` | Admin | Deletes a category (`?kind=product|service`) |

### Customer Enquiries (`/api/enquiries`)
| Method | Route | Access | Description |
|---|---|---|---|
| `POST` | `/api/enquiries` | Public (Rate-limited) | Validates & saves general/product/service enquiry to Firestore `enquiries` |
| `GET` | `/api/enquiries` | Admin | Lists enquiries with `?status=`, `?type=`, `?q=` search |
| `GET` | `/api/enquiries/:id` | Admin | Fetches single enquiry details |
| `PATCH` | `/api/enquiries/:id` | Admin | Updates enquiry `status` and `internalNotes`, logs to `adminLogs` |

### Quotation Requests (`/api/quotes`)
| Method | Route | Access | Description |
|---|---|---|---|
| `POST` | `/api/quotes` | Public (Rate-limited) | Validates & saves quotation request to `quoteRequests` and generates unique `referenceNumber` (`MUK-QT-YYYYMMDD-XXXX`) |
| `GET` | `/api/quotes` | Admin | Lists quotation requests with `?status=` and `?q=` search |
| `GET` | `/api/quotes/:id` | Admin | Fetches single quotation request |
| `PATCH` | `/api/quotes/:id` | Admin | Updates quotation `status` and `followUpNotes`, logs to `adminLogs` |

### Website Content (`/api/site-content`)
| Method | Route | Access | Description |
|---|---|---|---|
| `GET` | `/api/site-content` | Public | Returns `siteContent/company` |
| `PUT` | `/api/site-content` | Admin | Updates editable company profile, About sections, Contact/WhatsApp, and Social links |

### Administrator (`/api/admin`)
| Method | Route | Access | Description |
|---|---|---|---|
| `GET` | `/api/admin/dashboard` | Admin | Returns overview metrics (total/available/unavailable products, total services, new enquiries, pending quotes) + recent `adminLogs` |
| `GET` | `/api/admin/profile` | Admin | Returns verified administrator profile from token + `administrators/{uid}` |
