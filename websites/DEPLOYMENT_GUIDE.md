# Deployment and Local Setup Guide

**Project:** MUKSAFAL Agric & Trading Platform  
**Version:** 2.0  
**Date:** 16 December 2026  
**Stack:** React + Vite + Tailwind CSS (Frontend) | Node.js + Express.js + Firebase Admin SDK (Backend) | Firebase (Auth, Firestore, Storage)

---

## 1. Prerequisites
- Node.js `v20+` and npm `v10+`
- A Google Firebase project with the following services enabled:
  - **Firebase Authentication** (Email/Password sign-in provider enabled)
  - **Cloud Firestore** (Native mode)
  - **Firebase Storage**
- Firebase CLI (`npm install -g firebase-tools`) for deploying Firestore rules, indexes, and Storage rules.

---

## 2. Environment Variables

### 2.1 Frontend (`.env` at repository root — public Firebase Web SDK config only)
> **Security Rule:** Never place Firebase Admin private keys or service account JSON inside frontend `.env` files. Only public `VITE_` variables are allowed in the browser bundle.

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_FIREBASE_API_KEY=your_web_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project-id.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 2.2 Backend (`backend/.env` — private server-only secrets)
Generate a service account private key from **Firebase Console -> Project Settings -> Service Accounts** and configure it exclusively in `backend/.env` (never committed to Git):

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

## 3. Local Development Setup

### Step 1: Install dependencies
```bash
# Frontend (repository root)
npm install

# Backend (separate Node.js + Express app)
cd backend && npm install
```

### Step 2: Deploy Firestore & Storage Security Rules and Indexes
```bash
firebase login
firebase use <your-project-id>
firebase deploy --only firestore:rules,firestore:indexes,storage
```

### Step 3: Seed initial marketplace categories & optional first admin
```bash
cd backend
npm run seed:categories

# Optional: grant verified admin privileges to an existing registered Firebase Auth user
node src/scripts/setAdminClaim.js --email admin@example.com --admin true
```

### Step 4: Run Frontend and Backend concurrently
```bash
# Terminal 1 — Express Backend API (http://localhost:5000)
cd backend && npm run dev

# Terminal 2 — React + Vite Frontend (http://localhost:5173)
npm run dev
```

---

## 4. Production Deployment Architecture

| Component | Recommended Hosting Options | Notes |
|---|---|---|
| **Frontend (`dist/`)** | Firebase Hosting, Vercel, Netlify, or Cloudflare Pages | Configure SPA rewrite (`/** -> /index.html`); set `VITE_API_BASE_URL` to the production backend HTTPS URL |
| **Backend (`backend/`)** | Google Cloud Run, Render, Railway, or VPS (PM2 + Nginx) | Provide `FIREBASE_PRIVATE_KEY` via platform secret manager; set `NODE_ENV=production` and exact `CORS_ORIGIN` |
| **Firebase Rules & Indexes** | Firebase CLI (`firebase deploy --only firestore,storage`) | Re-deploy whenever `firebase/firestore.rules`, `firebase.indexes.json`, or `firebase/storage.rules` change |

---

## 5. Pre-Production Checklist
- [ ] All company placeholders in `src/data/company.js` replaced with verified details approved by MUKSAFAL Agric & Trading.
- [ ] `firebase/firestore.rules`, `firebase/storage.rules`, and `firebase/firestore.indexes.json` deployed to the production Firebase project.
- [ ] Backend secrets configured strictly via host secret manager (zero credentials committed in Git).
- [ ] `CORS_ORIGIN` restricted to the production frontend domain over HTTPS.
- [ ] Initial agricultural `categories` seeded and at least one verified administrator claim assigned.
- [ ] Production frontend build (`npm run build`) and backend health check (`/api/health`) verified end-to-end.
