# Authentication and Security Design

**Project:** MUKSAFAL Agric & Trading Company Website  
**Version:** 3.0  
**Date:** 16 December 2026

---

## 1. Security Model Overview

Because MUKSAFAL Agric & Trading is a **company website** (not an open marketplace):
- **No public user registration or customer login exists.**
- **Firebase Authentication** is used **exclusively** for authorised MUKSAFAL staff administrators signing into `/admin/login`.
- **Authorisation is verified strictly server-side:** Express middleware calls `admin.auth().verifyIdToken(token, true)` via Firebase Admin SDK and checks the server-assigned custom claim `decodedToken.admin === true`. Frontend-supplied roles or headers are never trusted.
- **Zero Secret Leakage:** Firebase service account credentials live solely in `backend/.env` (never in frontend code or Git).

---

## 2. Provisioning Administrator Accounts

Authorised MUKSAFAL staff accounts are provisioned out-of-band by a project owner:
1. Create the staff email/password user in Firebase Console -> Authentication -> Users.
2. Grant the verified `admin: true` custom claim via `backend/src/scripts/setAdminClaim.js`:
   ```bash
   cd backend
   node src/scripts/setAdminClaim.js --email staff@muksafal.com --admin true
   ```
3. The staff member signs in at `/admin/login`. Every `/api/admin/*` request attaches `Authorization: Bearer <freshIdToken>`.

---

## 3. Cloud Firestore Security Rules (`firebase/firestore.rules`)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    function isAdmin() {
      return request.auth != null && request.auth.token.admin == true;
    }

    // PRODUCTS: published MUKSAFAL products are public; all writes go through Express Admin API
    match /products/{productId} {
      allow read: if resource.data.isPublished == true || isAdmin();
      allow write: if false;
    }

    // SERVICES: published MUKSAFAL services are public; all writes go through Express Admin API
    match /services/{serviceId} {
      allow read: if resource.data.isPublished == true || isAdmin();
      allow write: if false;
    }

    // SITE CONTENT: public company profile info; admin writes via Express Admin API
    match /siteContent/{docId} {
      allow read: if true;
      allow write: if false;
    }

    // ENQUIRIES: strictly private to verified MUKSAFAL admins; submitted via rate-limited Express API
    match /enquiries/{enquiryId} {
      allow read: if isAdmin();
      allow write: if false;
    }

    // ADMIN LOGS: strictly private to verified MUKSAFAL admins; written only via Admin SDK
    match /adminLogs/{logId} {
      allow read: if isAdmin();
      allow write: if false;
    }
  }
}
```

---

## 4. Firebase Storage Security Rules (`firebase/storage.rules`)

Only verified MUKSAFAL administrators can upload or delete product and service images, restricted to JPEG, PNG, and WebP up to 5 MB:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {

    function isAdmin() {
      return request.auth != null && request.auth.token.admin == true;
    }

    function isValidImage() {
      return request.resource != null
        && request.resource.size <= 5 * 1024 * 1024
        && request.resource.contentType in ['image/jpeg', 'image/png', 'image/webp'];
    }

    // MUKSAFAL product images
    match /products/{productId}/{fileName} {
      allow read: if true;
      allow write: if isAdmin() && isValidImage();
      allow delete: if isAdmin();
    }

    // MUKSAFAL service images
    match /services/{serviceId}/{fileName} {
      allow read: if true;
      allow write: if isAdmin() && isValidImage();
      allow delete: if isAdmin();
    }

    // Deny all other paths
    match /{allPaths=**} {
      allow read, write: if false;
    }
  }
}
```

---

## 5. Backend Express Hardening
- `helmet()` security headers on every response.
- Strict CORS allow-listing (`CORS_ORIGIN`).
- Rate limiting: global API limiter + stricter limiter (`20 requests / 15 min` per IP) on `POST /api/enquiries` to prevent form spam.
- Strict JSON body cap (`100kb`).
- Zod schema validation (`.strict()`) and HTML tag stripping on all user and admin inputs.
- Storage path/URL verification on product & service image updates.
