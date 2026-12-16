# Authentication and Security Design

**Project:** MUKSAFAL Agric & Trading Platform  
**Version:** 2.0  
**Date:** 16 December 2026

---

## 1. Security Architecture Principles

1. **Zero Trust of Frontend Claims:** The backend never trusts `uid`, `sellerId`, `role`, `isAdmin`, or `accountStatus` supplied in request bodies, query parameters, or headers. Identity and privileges are derived exclusively from Firebase Admin SDK token verification and server-side Firestore reads.
2. **Strict Secret Isolation:** Firebase Admin SDK service account credentials (`FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`) exist solely in `backend/.env` (excluded from Git) and are never referenced in Vite/React frontend code.
3. **Defence in Depth:** Access controls are enforced at **two independent layers**:
   - **Backend Express Middleware** (`verifyToken`, `requireActiveUser`, `requireAdmin`)
   - **Firebase Declarative Security Rules** (`firestore.rules` and `storage.rules`)
4. **Input Validation & Sanitisation:** Every Express route validates payloads against strict allow-listed schemas, rejects unexpected privileged fields, strips HTML/script tags, and bounds string lengths and numeric ranges.

---

## 2. Authentication Flow (Firebase Authentication + Express)

1. **Registration (`/register`):**
   - Frontend calls `createUserWithEmailAndPassword(auth, email, password)` via Firebase Web SDK.
   - Frontend obtains ID token (`user.getIdToken()`) and calls `POST /api/users/profile/init` with `Authorization: Bearer <idToken>`.
   - Express verifies the token via `admin.auth().verifyIdToken(token)` and creates `users/{uid}` with `role: "user"` and `accountStatus: "active"`.
2. **Sign In (`/login`):**
   - Frontend calls `signInWithEmailAndPassword(auth, email, password)`.
   - `AuthContext` listens to `onAuthStateChanged`, fetches the authenticated user profile from `GET /api/users/me`, and retrieves ID token claims (`getIdTokenResult()`).
3. **Protected Backend Requests:**
   - Frontend API client attaches `Authorization: Bearer <freshIdToken>`.
   - `verifyToken` middleware verifies the signature, expiration, audience, and revocation (`verifyIdToken(token, true)`).
   - `requireActiveUser` checks `users/{uid}.accountStatus !== "suspended"`.
   - `requireAdmin` verifies **both** `decodedToken.admin === true` AND `users/{uid}.role === "admin"`.
4. **Granting Administrator Privileges:**
   - Never exposed via public registration or profile endpoints.
   - Granted strictly out-of-band via `backend/src/scripts/setAdminClaim.js` using Firebase Admin SDK (`admin.auth().setCustomUserClaims(uid, { admin: true })` + updating `users/{uid}.role = "admin"`).

---

## 3. Cloud Firestore Security Rules (`firebase/firestore.rules`)

Even though sensitive mutations route through the Node.js Express API (which uses Firebase Admin SDK), Firestore Security Rules enforce strict least-privilege defaults against direct client access:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    function isSignedIn() {
      return request.auth != null;
    }

    function isOwner(uid) {
      return isSignedIn() && request.auth.uid == uid;
    }

    function isAdmin() {
      return isSignedIn()
        && request.auth.token.admin == true
        && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    // USERS: private to owner and admin; users cannot escalate role or accountStatus
    match /users/{userId} {
      allow read: if isOwner(userId) || isAdmin();
      allow create: if false; // Created via backend /api/users/profile/init
      allow update: if isOwner(userId)
        && !request.resource.data.diff(resource.data).affectedKeys()
            .hasAny(['role', 'accountStatus', 'uid', 'createdAt']);
      allow delete: if false;
    }

    // CATEGORIES: publicly readable; admin-only writes via backend
    match /categories/{categoryId} {
      allow read: if true;
      allow write: if false;
    }

    // LISTINGS: active listings are public; inactive/suspended readable only by owner or admin;
    // all writes go through validated Express API endpoints
    match /listings/{listingId} {
      allow read: if resource.data.status == 'active'
        || (isSignedIn() && resource.data.sellerId == request.auth.uid)
        || isAdmin();
      allow write: if false;
    }

    // ENQUIRIES: strictly private to buyer, seller, or admin
    match /enquiries/{enquiryId} {
      allow read: if isAdmin()
        || (isSignedIn() && (
          resource.data.sellerId == request.auth.uid ||
          resource.data.buyerId == request.auth.uid
        ));
      allow write: if false;
    }

    // FAVOURITES: private to owning user
    match /favourites/{favId} {
      allow read: if isSignedIn() && resource.data.userId == request.auth.uid;
      allow write: if false;
    }

    // REPORTS: visible to reporter or admin only
    match /reports/{reportId} {
      allow read: if isAdmin()
        || (isSignedIn() && resource.data.reporterId == request.auth.uid);
      allow write: if false;
    }

    // NOTIFICATIONS: private to recipient
    match /notifications/{notificationId} {
      allow read: if isSignedIn() && resource.data.userId == request.auth.uid;
      allow write: if false;
    }

    // ADMIN LOGS: admin-read only; immutable writes exclusively from Firebase Admin SDK
    match /adminLogs/{logId} {
      allow read: if isAdmin();
      allow write: if false;
    }
  }
}
```

---

## 4. Firebase Storage Security Rules (`firebase/storage.rules`)

Restricts uploads to authenticated owners, enforces strict image MIME types (`image/jpeg`, `image/png`, `image/webp`), and enforces file size limits (`5 MB` for listing media, `2 MB` for profile avatars):

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {

    function isSignedIn() {
      return request.auth != null;
    }

    function isValidImageType() {
      return request.resource.contentType in ['image/jpeg', 'image/png', 'image/webp'];
    }

    // Product & service listing images: public read, owner-scoped validated upload/delete
    match /listings/{userId}/{listingId}/{fileName} {
      allow read: if true;
      allow write: if isSignedIn()
        && request.auth.uid == userId
        && request.resource != null
        && request.resource.size <= 5 * 1024 * 1024
        && isValidImageType();
      allow delete: if isSignedIn()
        && (request.auth.uid == userId || request.auth.token.admin == true);
    }

    // User profile pictures: public read (for seller cards), owner-scoped upload max 2 MB
    match /profiles/{userId}/{fileName} {
      allow read: if true;
      allow write: if isSignedIn()
        && request.auth.uid == userId
        && request.resource != null
        && request.resource.size <= 2 * 1024 * 1024
        && isValidImageType();
      allow delete: if isSignedIn()
        && (request.auth.uid == userId || request.auth.token.admin == true);
    }

    // Deny everything else by default
    match /{allPaths=**} {
      allow read, write: if false;
    }
  }
}
```

---

## 5. Additional Backend Hardening Controls

- **HTTP Security Headers:** `helmet()` enabled on Express.
- **Strict CORS Policy:** Allow only configured frontend origins (`CORS_ORIGIN`).
- **Rate Limiting:** `express-rate-limit` applied globally (e.g., 120 req/min) with stricter limits on enquiries, reports, and auth profile initialization (e.g., 20 req/15 min).
- **Body Size Caps:** `express.json({ limit: '100kb' })` to prevent payload abuse.
- **Storage URL Validation:** Backend verifies that listing/profile image `path` values start with `listings/${req.user.uid}/` or `profiles/${req.user.uid}/` and URLs belong to the configured Firebase Storage bucket.
- **Safe Error Responses:** Never leak stack traces, internal Firestore queries, or Firebase Admin credential details in production responses.
