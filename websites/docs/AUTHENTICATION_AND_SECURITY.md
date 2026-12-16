# Authentication and Security Design

**Project:** MUKSAFAL Agric & Trading Official Company Website  
**Version:** 3.1  
**Date:** 16 December 2026

---

## 1. Core Security Principles

1. **Administrator-Only Firebase Authentication:** No public registration or customer login exists. Staff admin accounts are created in Firebase Authentication and explicitly authorised via `backend/src/scripts/setAdminClaim.js`, which sets **both** the Firebase Auth custom claim `admin: true` and an active `administrators/{uid}` Firestore record.
2. **Backend Enforcement (Admin SDK Bypass Awareness):** Firebase Admin SDK bypasses Firestore Security Rules by design. Therefore, every protected Express route enforces `verifyAdminToken`, which:
   - Extracts and verifies the `Authorization: Bearer <idToken>` using `admin.auth().verifyIdToken(token, true)`.
   - Confirms `decodedToken.admin === true`.
   - Confirms an active `administrators/{uid}` record (`isActive !== false`) in Firestore.
   - Never trusts `role`, `isAdmin`, or `uid` passed in request bodies, query strings, or custom headers.
3. **Secret Isolation:** Firebase service account private keys live strictly in `backend/.env` (excluded from Git via `.gitignore`). Frontend `.env` holds only public `VITE_FIREBASE_*` keys.
4. **Input Validation & Sanitisation:** Strict Zod schemas (`.strict()`) reject unexpected fields; HTML tags and control characters are stripped before Firestore writes.
5. **Abuse Protection:** `helmet()` HTTP headers, strict `CORS_ORIGIN` allow-list, JSON body size cap (`100kb`), and `express-rate-limit` on public API and form submission routes (`POST /api/enquiries`, `POST /api/quotes`).

---

## 2. Cloud Firestore Security Rules (`firebase/firestore.rules`)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    function isAdmin() {
      return request.auth != null
        && request.auth.token.admin == true
        && exists(/databases/$(database)/documents/administrators/$(request.auth.uid))
        && get(/databases/$(database)/documents/administrators/$(request.auth.uid)).data.isActive == true;
    }

    match /products/{productId} {
      allow read: if resource.data.isPublished == true || isAdmin();
      allow write: if false;
    }

    match /productCategories/{categoryId} {
      allow read: if true;
      allow write: if false;
    }

    match /services/{serviceId} {
      allow read: if resource.data.isPublished == true || isAdmin();
      allow write: if false;
    }

    match /serviceCategories/{categoryId} {
      allow read: if true;
      allow write: if false;
    }

    match /siteContent/{docId} {
      allow read: if true;
      allow write: if false;
    }

    match /enquiries/{enquiryId} {
      allow read: if isAdmin();
      allow write: if false;
    }

    match /quoteRequests/{quoteId} {
      allow read: if isAdmin();
      allow write: if false;
    }

    match /administrators/{uid} {
      allow read: if request.auth != null && (request.auth.uid == uid || isAdmin());
      allow write: if false;
    }

    match /adminLogs/{logId} {
      allow read: if isAdmin();
      allow write: if false;
    }
  }
}
```

---

## 3. Firebase Storage Security Rules (`firebase/storage.rules`)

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

    match /products/{productId}/{fileName} {
      allow read: if true;
      allow write: if isAdmin() && isValidImage();
      allow delete: if isAdmin();
    }

    match /services/{serviceId}/{fileName} {
      allow read: if true;
      allow write: if isAdmin() && isValidImage();
      allow delete: if isAdmin();
    }

    match /company/{fileName} {
      allow read: if true;
      allow write: if isAdmin() && isValidImage();
      allow delete: if isAdmin();
    }

    match /{allPaths=**} {
      allow read, write: if false;
    }
  }
}
```
