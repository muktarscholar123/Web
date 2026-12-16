# Database Design (Cloud Firestore)

**Project:** MUKSAFAL Agric & Trading Official Company Website  
**Version:** 3.1  
**Date:** 16 December 2026  
**Database Engine:** Google Cloud Firestore (Native Mode)

---

## 1. Nine Firestore Collections

| # | Collection | Document ID | Purpose |
|---|---|---|---|
| 1 | `products` | Slug or Firestore ID | Agricultural products offered exclusively by MUKSAFAL |
| 2 | `productCategories` | Slug (e.g. `grains-and-cereals`) | Admin-editable product categories |
| 3 | `services` | Slug or Firestore ID | Agricultural services provided exclusively by MUKSAFAL |
| 4 | `serviceCategories` | Slug (e.g. `commodity-trading`) | Admin-editable service categories |
| 5 | `enquiries` | Auto-generated ID | General, product, and service customer enquiries |
| 6 | `quoteRequests` | Auto-generated ID | Structured quotation requests with unique reference numbers |
| 7 | `administrators` | Firebase Auth `uid` | Authorised MUKSAFAL staff administrator records |
| 8 | `adminLogs` | Auto-generated ID | Immutable audit trail of administrative activity |
| 9 | `siteContent` | Singleton `company` | Editable About Us, Why Choose Us, Contact, and WhatsApp settings |

---

## 2. Collection Schemas

### 2.1 `products/{productId}`
```json
{
  "id": "string",
  "slug": "string (unique lowercase slug, e.g. 'yellow-maize')",
  "name": "string (2-120 chars)",
  "shortDescription": "string (10-300 chars)",
  "fullDescription": "string (20-4000 chars)",
  "categoryId": "string (references productCategories/{id})",
  "category": "string (display name)",
  "images": [
    { "url": "string", "path": "string | null", "alt": "string" }
  ],
  "specifications": [
    { "label": "string", "value": "string" }
  ],
  "packaging": "string (optional)",
  "supplyInfo": "string (optional supply/quantity notes)",
  "availabilityStatus": "available | seasonal | upon_enquiry | unavailable",
  "availabilityText": "string",
  "featured": "boolean",
  "isPublished": "boolean (default: true)",
  "isSample": "boolean (true only for unconfirmed illustrative entries)",
  "sortOrder": "number",
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

### 2.2 `productCategories/{categoryId}` & `serviceCategories/{categoryId}`
```json
{
  "id": "string (slug)",
  "name": "string (2-80 chars)",
  "slug": "string",
  "description": "string (optional, max 300 chars)",
  "sortOrder": "number",
  "isActive": "boolean (default: true)",
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

### 2.3 `services/{serviceId}`
```json
{
  "id": "string",
  "slug": "string (unique lowercase slug)",
  "name": "string (2-120 chars)",
  "shortDescription": "string (10-300 chars)",
  "fullDescription": "string (20-4000 chars)",
  "categoryId": "string (references serviceCategories/{id})",
  "category": "string",
  "icon": "sprout | package | truck | shield | wheat | clipboard",
  "images": [
    { "url": "string", "path": "string | null", "alt": "string" }
  ],
  "processSteps": ["string (ordered service delivery steps)"],
  "benefits": ["string (key service benefits)"],
  "coverage": "string (optional service coverage information)",
  "ctaLabel": "string",
  "featured": "boolean",
  "isPublished": "boolean (default: true)",
  "sortOrder": "number",
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

### 2.4 `enquiries/{enquiryId}`
```json
{
  "id": "string",
  "enquiryType": "general | product | service",
  "customerName": "string (2-100 chars)",
  "email": "string (validated email)",
  "phone": "string (optional or 7-15 digits)",
  "subject": "string (3-150 chars)",
  "itemOfInterest": "string (optional product or service name)",
  "itemSlug": "string | null",
  "message": "string (10-2000 chars)",
  "status": "New | In Progress | Responded | Completed | Closed (default: 'New')",
  "internalNotes": "string (private staff notes)",
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

### 2.5 `quoteRequests/{quoteId}`
```json
{
  "id": "string",
  "referenceNumber": "string (unique, e.g. 'MUK-QT-20261216-4821')",
  "fullName": "string (2-100 chars)",
  "organization": "string (optional, max 120 chars)",
  "email": "string (validated email)",
  "phone": "string (required, 7-15 digits)",
  "itemRequested": "string (product or service name)",
  "quantity": "number | null (positive number when provided)",
  "unit": "string (e.g. 'Metric Tons', 'Bags', 'Kilograms', 'Service / Project')",
  "deliveryLocation": "string (required, 2-150 chars)",
  "preferredTimeframe": "string (optional, max 120 chars)",
  "additionalRequirements": "string (optional, max 2000 chars)",
  "status": "New | In Progress | Responded | Completed | Closed (default: 'New')",
  "followUpNotes": "string (private staff notes)",
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

### 2.6 `administrators/{uid}`
```json
{
  "uid": "string (matches Firebase Auth UID)",
  "email": "string",
  "displayName": "string",
  "role": "admin | super_admin",
  "isActive": "boolean (default: true)",
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

### 2.7 `adminLogs/{logId}`
```json
{
  "id": "string",
  "adminId": "string",
  "adminEmail": "string",
  "action": "string (e.g. 'create_product', 'update_quote', 'update_site_content')",
  "targetCollection": "string",
  "targetId": "string",
  "summary": "string",
  "createdAt": "Timestamp"
}
```

### 2.8 `siteContent/company`
```json
{
  "companyName": "MUKSAFAL Agric & Trading",
  "tagline": "string",
  "heroHeadline": "string",
  "heroIntro": "string",
  "shortDescription": "string",
  "aboutIntro": "string",
  "aboutBackground": "string",
  "mission": "string",
  "vision": "string",
  "businessObjectives": ["string"],
  "tradingApproach": "string",
  "whyChooseUs": [{ "title": "string", "description": "string" }],
  "businessHighlights": [{ "title": "string", "description": "string" }],
  "contact": {
    "phone": "string",
    "email": "string",
    "whatsappNumber": "string (digits with country code; empty until confirmed)",
    "address": "string",
    "businessHours": "string",
    "mapEmbedUrl": "string (empty until confirmed address supplied)"
  },
  "socialLinks": {
    "facebook": "string",
    "instagram": "string",
    "linkedin": "string",
    "x": "string"
  },
  "updatedAt": "Timestamp",
  "updatedBy": "string"
}
```

---

## 3. Firestore Composite Indexes (`firebase/firestore.indexes.json`)

- `products`: `(isPublished ASC, sortOrder ASC)` and `(isPublished ASC, featured ASC, sortOrder ASC)`
- `services`: `(isPublished ASC, sortOrder ASC)` and `(isPublished ASC, featured ASC, sortOrder ASC)`
- `enquiries`: `(status ASC, createdAt DESC)` and `(enquiryType ASC, createdAt DESC)`
- `quoteRequests`: `(status ASC, createdAt DESC)`
- `adminLogs`: `(createdAt DESC)`
