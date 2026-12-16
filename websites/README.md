# MUKSAFAL Agric & Trading — Platform Documentation

**Version:** 2.0  
**Date:** 16 December 2026  
**Stack:** React.js, Vite, Tailwind CSS, React Router, Lucide React | Node.js, Express.js | Firebase (Auth, Firestore, Storage, Admin SDK)

## Purpose
This documentation defines the architecture, database design, security model, open marketplace modules, REST API, UI/UX standards, and deployment workflow for the **MUKSAFAL Agric & Trading** corporate website and integrated **Open Agricultural Marketplace**.

## Core Platform Documentation (v2.0 — Firebase & Node.js)

| File | Purpose |
|---|---|
| `PROJECT_OVERVIEW.md` | Platform vision, final technology stack, user roles, and scope |
| `SOFTWARE_REQUIREMENTS_SPECIFICATION.md` | Full functional, security, and non-functional requirements |
| `SYSTEM_ARCHITECTURE.md` | Frontend, separate Node.js/Express backend, and Firebase architecture |
| `DATABASE_DESIGN.md` | Cloud Firestore collections (`users`, `categories`, `listings`, `enquiries`, `favourites`, `reports`, `notifications`, `adminLogs`) and indexes |
| `MARKETPLACE_MODULES.md` | Open immediate-publish marketplace workflows, seller dashboard, enquiries, WhatsApp, and admin moderation |
| `AUTHENTICATION_AND_SECURITY.md` | Firebase Auth, ID token verification, RBAC, and Firestore & Storage Security Rules |
| `API_AND_BACKEND_DESIGN.md` | Express.js REST API endpoints, Zod validation, sanitisation, and error format |
| `UI_UX_GUIDELINES.md` | Brand palette, Tailwind CSS integration, marketplace UI patterns, and accessibility |
| `DEPLOYMENT_GUIDE.md` | Local setup, environment variables, rules deployment, and production hosting |

## Preserved Corporate Website Documentation (Phase 1 Baseline)

The original corporate frontend baseline specifications remain in this repository for reference alongside the v2.0 platform docs:
- `SITE_MAP_AND_PAGE_SPECIFICATIONS.md` — Corporate pages preserved in v2.0 (`/`, `/about`, `/services`, `/commodities`, `/request-a-quote`, `/contact`)
- `COMPONENT_SPECIFICATIONS.md` — Reusable corporate UI components
- `CONTENT_GUIDELINES.md` — Content integrity and company placeholder rules
- `INTERACTIONS_AND_FORM_BEHAVIOUR.md` — Corporate form validation behaviour
- `TESTING_CHECKLIST.md` — Frontend QA checklist
- `SRS_FRONTEND.md`, `SYSTEM_DESIGN_FRONTEND.md`, `FRONTEND_ARCHITECTURE.md`, `DEVELOPMENT_ROADMAP.md`, `ANTIGRAVITY_MASTER_PROMPT.md` — Phase 1 historical baseline (superseded for backend/marketplace work by the v2.0 documents above)
