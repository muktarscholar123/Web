# Deployment and Local Setup Guide

**Project:** MUKSAFAL Agric & Trading Official Company Website  
**Version:** 3.1  
**Date:** 16 December 2026

---

## 1. Prerequisites
- Node.js `v20+` and npm `v10+`
- Firebase project with:
  - **Authentication** (Email/Password provider enabled)
  - **Cloud Firestore** (Native mode)
  - **Firebase Storage**
- Firebase CLI (`npm install -g firebase-tools`)

---

## 2. Environment Variables

### Frontend (`.env` at project root — public keys only)
Copy `.env.example` to `.env`:
```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

### Backend (`backend/.env` — server-only private credentials)
Copy `backend/.env.example` to `backend/.env` (never commit `.env` to Git):
```env
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_STORAGE_BUCKET=
```

---

## 3. Local Development Setup

```bash
# 1. Install frontend and backend dependencies
npm install
cd backend && npm install && cd ..

# 2. Deploy Firestore rules, indexes, and Storage rules
firebase login
firebase use <your-firebase-project-id>
firebase deploy --only firestore:rules,firestore:indexes,storage

# 3. Seed initial categories, products, services, and editable company content
cd backend && npm run seed:company

# 4. Provision an authorised MUKSAFAL administrator
#    (Create the user in Firebase Console -> Authentication first)
node src/scripts/setAdminClaim.js --email admin@muksafal.com --admin true

# 5. Start backend API (Terminal 1) and frontend Vite server (Terminal 2)
cd backend && npm run dev    # http://localhost:5000
npm run dev                  # http://localhost:5173
```

---

## 4. Production Hosting Checklist

### Frontend (Vercel or Netlify)
- Build command: `npm run build`
- Publish directory: `dist`
- SPA rewrite rule: redirect all non-asset routes to `/index.html`
- Configure `VITE_API_BASE_URL` (pointing to your HTTPS backend URL) and `VITE_FIREBASE_*` public environment variables in host settings.

### Backend (Render, Railway, or Google Cloud Run)
- Root directory: `backend`
- Start command: `npm start`
- Set `NODE_ENV=production`, `CORS_ORIGIN=https://your-production-domain.com`, and Firebase Admin SDK secrets via the host's encrypted environment variable store.

### Firebase
- Deploy `firebase/firestore.rules`, `firebase/firestore.indexes.json`, and `firebase/storage.rules`.
- Confirm Email/Password sign-in is enabled and public self-registration is disabled in the app UI.
- Replace all development company placeholders via the Admin Dashboard (`Website Content`) before going live.
