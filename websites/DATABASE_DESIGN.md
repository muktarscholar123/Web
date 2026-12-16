# Database Design (Cloud Firestore)

**Project:** MUKSAFAL Agric & Trading Platform  
**Version:** 2.0  
**Date:** 16 December 2026  
**Database Engine:** Google Cloud Firestore (Native Mode)

---

## 1. Collection Overview

All persistent application data is stored in **8 top-level Cloud Firestore collections**:

| Collection | Document ID Strategy | Purpose |
|---|---|---|
| `users` | Firebase Auth `uid` | User profiles, contact details, account status, and role |
| `categories` | Slug (e.g., `grains`, `farm-machinery`) | Structured agricultural product and service categories |
| `listings` | Auto-generated Firestore ID | Publicly browsable agricultural product and service listings |
| `enquiries` | Auto-generated Firestore ID | Buyer-to-seller listing enquiries |
| `favourites` | Composite `${uid}_${listingId}` | Authenticated user saved/bookmarked listings |
| `reports` | Auto-generated Firestore ID | Post-publication user reports against listings |
| `notifications` | Auto-generated Firestore ID | Per-user enquiry and moderation notifications |
| `adminLogs` | Auto-generated Firestore ID | Immutable audit log of administrator moderation actions |

---

## 2. Detailed Collection Schemas

### 2.1 `users/{uid}`
Stores public seller metadata alongside private account details. Public listing views only expose safe seller summary fields (`displayName`, `businessName`, `location`, `photoURL`, `whatsappNumber` when opted in).

```json
{
  "uid": "string (matches Firebase Auth UID)",
  "email": "string (private — visible only to owner & admin)",
  "displayName": "string (required, 2-80 chars)",
  "businessName": "string (optional, max 100 chars)",
  "phone": "string (optional, E.164 or local format)",
  "whatsappNumber": "string (optional, digits only with country code)",
  "location": "string (optional, city/state)",
  "bio": "string (optional, max 500 chars)",
  "photoURL": "string | null (Firebase Storage URL)",
  "role": "user | admin (managed server-side only; default: 'user')",
  "accountStatus": "active | suspended (managed server-side only)",
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

### 2.2 `categories/{categoryId}`
Seeded and managed by administrators; publicly readable.

```json
{
  "id": "string (slug, e.g. 'grains')",
  "name": "string (e.g. 'Grains & Cereals')",
  "type": "product | service | both",
  "description": "string",
  "icon": "string (Lucide icon identifier)",
  "isActive": "boolean (default: true)",
  "sortOrder": "number",
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

### 2.3 `listings/{listingId}`
Represents any agricultural product or agricultural service published immediately by an authenticated user.

```json
{
  "id": "string",
  "sellerId": "string (Firebase Auth UID, set server-side)",
  "sellerSnapshot": {
    "displayName": "string",
    "businessName": "string",
    "photoURL": "string | null",
    "whatsappNumber": "string | null"
  },
  "listingType": "product | service",
  "title": "string (5-120 chars)",
  "description": "string (20-3000 chars)",
  "categoryId": "string (references categories/{id})",
  "categoryName": "string (denormalised for display)",
  "price": "number | null (null when priceType == 'negotiable')",
  "currency": "string (e.g. 'NGN' | 'USD')",
  "priceType": "fixed | negotiable | per_unit",
  "unit": "string (e.g. 'Metric Ton', '50kg Bag', 'Kilogram', 'Hectare', 'Service')",
  "quantityAvailable": "number | null",
  "location": {
    "state": "string",
    "city": "string"
  },
  "images": [
    {
      "url": "string (Firebase Storage URL)",
      "path": "string (Storage object path for clean deletion)",
      "alt": "string"
    }
  ],
  "searchTokens": ["array of lowercase keywords for prefix/token filtering"],
  "status": "active | inactive | suspended | removed (default on create: 'active')",
  "moderationNote": "string | null (populated only if moderated by admin)",
  "moderatedBy": "string | null (admin UID)",
  "moderatedAt": "Timestamp | null",
  "viewsCount": "number (default: 0)",
  "enquiriesCount": "number (default: 0)",
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

### 2.4 `enquiries/{enquiryId}`
Stores buyer enquiries submitted for a specific listing. Private to `buyerId` (if registered), `sellerId`, and administrators.

```json
{
  "id": "string",
  "listingId": "string",
  "listingTitle": "string",
  "sellerId": "string",
  "buyerId": "string | null (null for guest enquiries)",
  "buyerName": "string (required)",
  "buyerEmail": "string (required, validated)",
  "buyerPhone": "string (required)",
  "quantityRequested": "number | null",
  "unit": "string | null",
  "message": "string (10-1500 chars)",
  "status": "new | read | replied | closed (default: 'new')",
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

### 2.5 `favourites/{uid}_{listingId}`
Composite ID prevents duplicate saves natively and allows O(1) lookup.

```json
{
  "userId": "string (owner UID)",
  "listingId": "string",
  "listingTitle": "string",
  "listingImage": "string | null",
  "listingPrice": "number | null",
  "listingCurrency": "string",
  "createdAt": "Timestamp"
}
```

### 2.6 `reports/{reportId}`
Stores post-publication user reports for administrator review.

```json
{
  "id": "string",
  "listingId": "string",
  "listingTitle": "string",
  "sellerId": "string",
  "reporterId": "string (authenticated user UID)",
  "reason": "fraud | prohibited_item | misleading | spam | inappropriate | other",
  "details": "string (10-1000 chars)",
  "status": "open | under_review | resolved | dismissed (default: 'open')",
  "resolutionNote": "string | null",
  "reviewedBy": "string | null (admin UID)",
  "reviewedAt": "Timestamp | null",
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

### 2.7 `notifications/{notificationId}`
Per-user notifications generated server-side by the Express backend.

```json
{
  "id": "string",
  "userId": "string (recipient UID)",
  "type": "new_enquiry | listing_moderated | report_resolved | system",
  "title": "string",
  "message": "string",
  "relatedEntityType": "listing | enquiry | report | null",
  "relatedEntityId": "string | null",
  "isRead": "boolean (default: false)",
  "createdAt": "Timestamp"
}
```

### 2.8 `adminLogs/{logId}`
Append-only audit log created exclusively via Firebase Admin SDK on backend admin endpoints.

```json
{
  "id": "string",
  "adminId": "string (verified admin UID)",
  "adminEmail": "string",
  "action": "suspend_listing | restore_listing | remove_listing | dismiss_report | resolve_report | suspend_user | restore_user | manage_category",
  "targetCollection": "listings | reports | users | categories",
  "targetId": "string",
  "reason": "string (required for moderation actions)",
  "metadata": "map (previousStatus, newStatus, reportId, etc.)",
  "createdAt": "Timestamp"
}
```

---

## 3. Recommended Firestore Composite Indexes (`firestore.indexes.json`)

| Collection | Fields Indexed | Query Served |
|---|---|---|
| `listings` | `status ASC`, `createdAt DESC` | Default public marketplace feed |
| `listings` | `status ASC`, `listingType ASC`, `createdAt DESC` | Filter by product vs. service |
| `listings` | `status ASC`, `categoryId ASC`, `createdAt DESC` | Filter by category |
| `listings` | `status ASC`, `categoryId ASC`, `price ASC` | Category + price sort |
| `listings` | `sellerId ASC`, `createdAt DESC` | Seller "My Listings" dashboard |
| `enquiries` | `sellerId ASC`, `createdAt DESC` | Seller incoming enquiries |
| `enquiries` | `buyerId ASC`, `createdAt DESC` | Buyer sent enquiries |
| `favourites` | `userId ASC`, `createdAt DESC` | User saved listings |
| `reports` | `status ASC`, `createdAt DESC` | Admin open reports queue |
| `notifications` | `userId ASC`, `isRead ASC`, `createdAt DESC` | Unread & recent notifications |
| `adminLogs` | `createdAt DESC` | Chronological admin audit trail |
