# Frontend Architecture

> **v3.0 Platform Update (16 December 2026):** The frontend integrates **Tailwind CSS** alongside the existing corporate CSS design tokens and connects to the separate **Node.js + Express.js** backend and **Firebase Web SDK** (admin-only Auth + admin Storage uploads) for the MUKSAFAL company website and private administrator dashboard. See [`SYSTEM_ARCHITECTURE.md`](./SYSTEM_ARCHITECTURE.md) for the complete v3.0 directory structure.

## 1. Recommended stack
- React
- Vite
- Tailwind CSS (alongside preserved corporate CSS modules/tokens)
- React Router
- Lucide React
- Firebase Web SDK (`firebase/auth`, `firebase/storage`) for private administrator login and product/service image uploads

## 2. Suggested project structure

```text
muksafal-website/
├── public/
│   ├── images/
│   └── favicon.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── PageContainer.jsx
│   │   ├── common/
│   │   │   ├── Button.jsx
│   │   │   ├── PageHeading.jsx
│   │   │   └── FormField.jsx
│   │   ├── home/
│   │   ├── commodities/
│   │   └── forms/
│   ├── data/
│   │   ├── commodities.js
│   │   └── services.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Commodities.jsx
│   │   ├── RequestQuote.jsx
│   │   └── Contact.jsx
│   ├── routes/
│   │   └── AppRoutes.jsx
│   ├── styles/
│   │   ├── global.css
│   │   └── variables.css
│   ├── utils/
│   │   └── validation.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## 3. Architecture rules
- Keep page components separate from shared layout components.
- Keep static content in local data files.
- Keep validation functions in a utility module.
- Keep routing configuration centralised.
- Use responsive CSS and reusable design tokens.
- Do not include API calls, database clients, authentication, or environment secrets.

## 4. Local development
Typical commands:
```bash
npm install
npm run dev
npm run build
npm run preview
```

The exact scripts should be confirmed in `package.json`.

## 5. Future backend readiness
Keep the form UI independent from its submission mechanism. If a backend is approved later, add a dedicated service layer and replace the demonstration-only handler. Do not pre-build an assumed backend.
