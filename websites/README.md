# MUKSAFAL Agric & Trading — Official Company Website

Official corporate website and private staff administrator dashboard for **MUKSAFAL Agric & Trading** — showcasing the company's agricultural products and services, enabling direct customer enquiries and quotation requests, and allowing authorised staff to manage catalog and website content through Firebase and Node.js.

> **Business Scope:** This is a single-company agricultural corporate website—**not** a third-party marketplace or e-commerce store. There are no customer accounts, third-party sellers, shopping carts, checkouts, or online payments.

---

## Technologies Used

- **Frontend:** React.js, Vite, Tailwind CSS, React Router, Lucide React, Firebase Web SDK (admin Auth + Storage)
- **Backend:** Node.js, Express.js, Firebase Admin SDK, Zod, Helmet, CORS, express-rate-limit
- **Firebase Services:** Firebase Authentication (admin only), Cloud Firestore, Firebase Storage, Firestore & Storage Security Rules

---

## Project Structure

```text
.
├── public/                     # Favicon, robots.txt, sitemap.xml, and optimised agricultural photography
├── src/                        # React + Vite + Tailwind CSS frontend
│   ├── components/             # Layout, common UI, products, forms, auth guard, admin dashboard
│   ├── context/                # Admin AuthContext & SiteDataContext
│   ├── data/                   # Default company/product/service fallback data
│   ├── pages/                  # Home, About, Our Products, Product Details, Our Services,
│   │                           # Service Details, Request a Quote, Contact, Legal, Admin
│   ├── routes/                 # Centralised React Router routes
│   ├── services/               # Firebase Web SDK, Express API client, Storage upload helper
│   ├── styles/                 # Tailwind v4 entry + preserved corporate CSS tokens
│   └── utils/                  # Validation, SEO title/meta helpers, WhatsApp link builders
├── backend/                    # Separate Node.js + Express.js + Firebase Admin SDK REST API
│   ├── server.js               # Server entry point
│   ├── src/                    # config, middleware, routes, services, validators, utils, scripts, tests
│   └── .env.example            # Backend environment template (secrets excluded from Git)
├── firebase/                   # firebase.json, firestore.rules, firestore.indexes.json, storage.rules
├── docs/                       # Complete 10-document technical documentation suite
├── .env.example                # Frontend public Firebase config template
└── package.json
```

---

## Documentation (`docs/`)

1. [Project Overview](docs/PROJECT_OVERVIEW.md)
2. [Software Requirements Specification](docs/SOFTWARE_REQUIREMENTS_SPECIFICATION.md)
3. [System Architecture](docs/SYSTEM_ARCHITECTURE.md)
4. [Database Design](docs/DATABASE_DESIGN.md)
5. [Website Modules](docs/WEBSITE_MODULES.md)
6. [Administrator Module](docs/ADMINISTRATOR_MODULE.md)
7. [Authentication & Security](docs/AUTHENTICATION_AND_SECURITY.md)
8. [API & Backend Design](docs/API_AND_BACKEND_DESIGN.md)
9. [UI/UX Guidelines](docs/UI_UX_GUIDELINES.md)
10. [Deployment Guide](docs/DEPLOYMENT_GUIDE.md)

---

## Installation & Setup

### 1. Install Dependencies
```bash
# Frontend (project root)
npm install

# Backend (separate Node.js + Express app)
cd backend && npm install && cd ..
```

### 2. Configure Environment Variables
- Copy `.env.example` to `.env` and populate your **public** Firebase Web SDK config (`VITE_FIREBASE_*`) and `VITE_API_BASE_URL`.
- Copy `backend/.env.example` to `backend/.env` and populate your **server-only** Firebase Admin service account credentials. Never expose service account keys in frontend code or commit `.env` files.

### 3. Firebase Configuration
```bash
firebase login
firebase use <your-firebase-project-id>
firebase deploy --only firestore:rules,firestore:indexes,storage

# Seed initial MUKSAFAL products, services, categories, and editable company content
cd backend && npm run seed:company

# Grant administrator privileges to an authorised Firebase Auth user
node src/scripts/setAdminClaim.js --email admin@muksafal.com --admin true
```

---

## Development Commands

```bash
# Frontend (project root)
npm run dev          # Start Vite dev server (http://localhost:5173)
npm run build        # Build production frontend bundle (dist/)
npm run preview      # Preview production frontend build

# Backend (inside backend/)
cd backend
npm run dev          # Start Express API with watch mode (http://localhost:5000)
npm start            # Start Express API in production mode
npm test             # Run automated backend validation & security tests
```

---

## Deployment

See [docs/DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md) for Vercel/Netlify frontend deployment, Render/Railway/Cloud Run backend deployment, and Firebase security rules deployment steps.
