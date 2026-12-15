# Frontend Architecture

## 1. Recommended stack
- React
- Vite
- React Router
- CSS Modules, plain CSS, or Tailwind CSS (choose one primary styling approach)
- Optional icon library such as Lucide React

No backend package or database SDK is required for this phase.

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
