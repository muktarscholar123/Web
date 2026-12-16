# Database Design (Cloud Firestore)

**Project:** MUKSAFAL Agric & Trading Company Website  
**Version:** 3.0  
**Date:** 16 December 2026  
**Database Engine:** Google Cloud Firestore (Native Mode)

---

## 1. Collection Overview

The company website uses **5 clean, purpose-built Cloud Firestore collections** (no customer account or third-party marketplace collections):

| Collection | Document ID | Purpose |
|---|---|---|
| `products` | URL-friendly slug or auto ID (e.g. `yellow-maize`) | Agricultural products offered exclusively by MUKSAFAL |
| `services` | URL-friendly slug or auto ID (e.g. `agricultural-sourcing`) | Agricultural services provided exclusively by MUKSAFAL |
| `enquiries` | Auto-generated Firestore ID | Customer product enquiries, service enquiries, quote requests, and general contact messages |
| `siteContent` | Singleton ID `company` | Basic editable company website content (overview, mission, vision, phone, email, WhatsApp, office address, business hours) |
| `adminLogs` | Auto-generated Firestore ID | Immutable audit trail of administrator updates |

---

## 2. Detailed Collection Schemas

### 2.1 `products/{productId}`
```json
{
  "id": "string (slug, e.g. 'yellow-maize')",
  "slug": "string (unique lowercase slug)",
  "name": "string (required, 2-120 chars)",
  "category": "Grains | Cash Crops | Livestock Feed | Processed | Other",
  "shortDescription": "string (10-300 chars)",
  "fullDescription": "string (20-3000 chars)",
  "specifications": [
    { "label": "Origin", "value": "To be confirmed per lot" },
    { "label": "Packaging", "value": "50 kg / 100 kg woven bags" }
  ],
  "availabilityStatus": "in_stock | seasonal | upon_enquiry | out_of_stock",
  "availabilityText": "string (e.g. 'Available upon enquiry')",
  "images": [
    {
      "url": "string (Firebase Storage URL or bundled /images/... path)",
      "path": "string | null (Firebase Storage object path for admin cleanup)",
      "alt": "string"
    }
  ],
  "featured": "boolean (shown on Home page featured section)",
  "isPublished": "boolean (default: true; unpublished items hidden from public)",
  "isSample": "boolean (marks illustrative sample data until confirmed by company)",
  "sortOrder": "number",
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

### 2.2 `services/{serviceId}`
```json
{
  "id": "string (slug, e.g. 'agricultural-sourcing')",
  "slug": "string (unique lowercase slug)",
  "title": "string (required, 2-120 chars)",
  "icon": "sprout | package | truck | shield | wheat | clipboard",
  "shortDescription": "string (10-300 chars)",
  "fullDescription": "string (20-3000 chars)",
  "highlights": ["string (bulleted service capabilities)"],
  "ctaLabel": "string (e.g. 'Request a Bulk Quote')",
  "images": [
    {
      "url": "string",
      "path": "string | null",
      "alt": "string"
    }
  ],
  "isPublished": "boolean (default: true)",
  "sortOrder": "number",
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

### 2.3 `enquiries/{enquiryId}`
Unified collection for all customer contact interactions (private to MUKSAFAL administrators).

```json
{
  "id": "string",
  "enquiryType": "product | service | quote | general",
  "fullName": "string (required, 2-100 chars)",
  "company": "string (optional, max 120 chars)",
  "email": "string (required, validated email)",
  "phone": "string (optional for general, required for quote/product/service)",
  "subject": "string (required for general, auto-populated for product/service/quote)",
  "relatedItemId": "string | null (productId or serviceId)",
  "relatedItemName": "string | null (e.g. 'Yellow Maize (Corn)')",
  "quantity": "number | null (positive number for quote requests)",
  "unit": "Metric Tons | Bags | Other | null",
  "deliveryLocation": "string (optional, required for quote requests)",
  "message": "string (required for general/product/service, optional notes for quote)",
  "status": "new | reviewed | responded | archived (default: 'new')",
  "adminNotes": "string (internal staff follow-up notes, default: '')",
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

### 2.4 `siteContent/company`
Stores editable company information managed by authorised MUKSAFAL staff.

```json
{
  "companyName": "MUKSAFAL Agric & Trading",
  "tagline": "Agricultural Sourcing & Bulk Commodity Trading",
  "shortDescription": "string",
  "aboutOverview": "string",
  "mission": "string",
  "vision": "string",
  "contact": {
    "phone": "string",
    "email": "string",
    "whatsappNumber": "string (digits with country code, empty if not configured)",
    "address": "string",
    "businessHours": "string"
  },
  "updatedAt": "Timestamp",
  "updatedBy": "string (admin UID)"
}
```

### 2.5 `adminLogs/{logId}`
Immutable audit log written exclusively by the Express backend using Firebase Admin SDK.

```json
{
  "id": "string",
  "adminId": "string",
  "adminEmail": "string",
  "action": "create_product | update_product | delete_product | create_service | update_service | delete_service | update_enquiry | update_site_content",
  "targetCollection": "products | services | enquiries | siteContent",
  "targetId": "string",
  "summary": "string",
  "createdAt": "Timestamp"
}
```

---

## 3. Firestore Composite Indexes (`firebase/firestore.indexes.json`)

| Collection | Fields | Query Served |
|---|---|---|
| `products` | `isPublished ASC`, `sortOrder ASC` | Public Our Products listing |
| `products` | `isPublished ASC`, `featured ASC`, `sortOrder ASC` | Home featured products |
| `services` | `isPublished ASC`, `sortOrder ASC` | Public Our Services listing |
| `enquiries` | `status ASC`, `createdAt DESC` | Admin enquiries filter by status |
| `enquiries` | `enquiryType ASC`, `createdAt DESC` | Admin enquiries filter by type |
