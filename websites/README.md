# MUKSAFAL Agric & Trading — Company Website Documentation

**Version:** 3.0  
**Date:** 16 December 2026  
**Stack:** React.js, Vite, Tailwind CSS, React Router, Lucide React | Node.js, Express.js | Firebase (Auth, Firestore, Storage, Admin SDK)

## Purpose
This documentation defines the architecture, requirements, Firestore schema, security rules, REST API, UI/UX guidelines, and private staff administrator dashboard for the **MUKSAFAL Agric & Trading** corporate website.

MUKSAFAL Agric & Trading's website showcases and promotes the agricultural products sold and services provided by the company, allows visitors to submit enquiries and quote requests, and provides a private administrator dashboard for authorised staff. It is **not** an e-commerce store or open third-party marketplace.

## Core Documentation (v3.0 — Company Website + Firebase & Node.js)

| File | Purpose |
|---|---|
| `PROJECT_OVERVIEW.md` | Company website vision, scope boundaries, and technology stack |
| `SOFTWARE_REQUIREMENTS_SPECIFICATION.md` | Complete functional, admin, security, and non-functional requirements |
| `SYSTEM_ARCHITECTURE.md` | Frontend, separate Node.js/Express backend, and Firebase architecture |
| `DATABASE_DESIGN.md` | Cloud Firestore collections (`products`, `services`, `enquiries`, `siteContent`, `adminLogs`) |
| `ADMIN_DASHBOARD_SPECIFICATION.md` | Private staff dashboard for managing products, availability, services, enquiries, and site content |
| `AUTHENTICATION_AND_SECURITY.md` | Admin-only Firebase Auth, token verification, Firestore & Storage Security Rules |
| `API_AND_BACKEND_DESIGN.md` | Express.js REST API endpoints, validation, and sanitisation |
| `UI_UX_GUIDELINES.md` | Brand palette (`#1B4332`, `#2D6A4F`, `#E9C46A`, `#F8F9FA`), typography, and responsive design |
| `DEPLOYMENT_GUIDE.md` | Local setup, environment variables, rules deployment, and production hosting |
| `DEVELOPMENT_ROADMAP.md` | Phased build and verification roadmap |

## Preserved Phase 1 Baseline Reference
- `SITE_MAP_AND_PAGE_SPECIFICATIONS.md`, `COMPONENT_SPECIFICATIONS.md`, `CONTENT_GUIDELINES.md`, `INTERACTIONS_AND_FORM_BEHAVIOUR.md`, `TESTING_CHECKLIST.md`, `SRS_FRONTEND.md`, `SYSTEM_DESIGN_FRONTEND.md`, `FRONTEND_ARCHITECTURE.md`, `ANTIGRAVITY_MASTER_PROMPT.md`
