# Deployment and Local Setup Guide

**Project:** MUKSAFAL Agric & Trading Company Website  
**Version:** 3.0  
**Date:** 16 December 2026  
**Stack:** React + Vite + Tailwind CSS (Frontend) | Node.js + Express.js + Firebase Admin SDK (Backend) | Firebase (Auth, Firestore, Storage)

---

## 1. Prerequisites
- Node.js `v20+` and npm `v10+`
- A Firebase project with:
  - **Firebase Authentication** (Email/Password enabled for MUKSAFAL staff admins)
  - **Cloud Firestore** (Native mode)
  - **Firebase Storage**
- Firebase CLI (`npm install -g firebase-tools`) for deploying security rules and indexes.

---

## 2. Environment Variables

### 2.1 Frontend (`.env` — public Firebase Web SDK config only)
```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_FIREBASE_API_KEY=your_web_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project-id.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 2.2 Backend (`backend/.env` — server-only private credentials, never committed)
```env
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project-id.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_STORAGE_BUCKET=your-project-id.firebasestorage.app
```

---

## 3. Local Setup Steps

```bash
# 1. Install dependencies
npm install
cd backend && npm install && cd ..

# 2. Deploy Firestore rules, indexes, and Storage rules
firebase login
firebase use <your-project-id>
firebase deploy --only firestore:rules,firestore:indexes,storage

# 3. Seed initial MUKSAFAL products, services, and company content into Firestore
cd backend && npm run seed:company

# 4. Provision an authorised MUKSAFAL staff admin account (create user in Firebase Auth first)
node src/scripts/setAdminClaim.js --email staff@muksafal.com --admin true

# 5. Start backend and frontend in separate terminals
cd backend && npm run dev    # http://localhost:5000
npm run dev                  # http://localhost:5173
```

---

## 4. Production Hosting
- **Frontend (`dist/`):** Deploy to Firebase Hosting, Vercel, Netlify, or Cloudflare Pages with SPA rewrite (`/** -> /index.html`).
- **Backend (`backend/`):** Deploy to Google Cloud Run, Render, Railway, or a Node.js VPS with `FIREBASE_PRIVATE_KEY` stored in the platform secret manager and `CORS_ORIGIN` restricted to the production domain.
- **Security Rules:** Re-deploy `firebase/firestore.rules`, `firebase/storage.rules`, and `firebase/firestore.indexes.json` whenever rules change.
