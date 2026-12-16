# Development Roadmap

> **v2.0 Platform Update (16 December 2026):** Phases 1–6 below represent the completed Phase 1 corporate website baseline. Phase 7+ implements the **Open Agricultural Marketplace** using **Tailwind CSS**, **Node.js + Express.js**, and **Firebase (Auth, Firestore, Storage, Admin SDK)**.

## Phase 7 — Architecture & Documentation (v2.0)
- Finalise Firebase + Node.js/Express architecture, Firestore schemas, security rules, and REST API specification.
- Review and approve proposed changes prior to implementation.

## Phase 8 — Firebase Security Rules & Separate Backend (`backend/`)
- Create `firebase/firestore.rules`, `firebase/storage.rules`, and `firebase/firestore.indexes.json`.
- Build standalone Node.js + Express.js backend with Firebase Admin SDK, `verifyToken` & `requireAdmin` middleware, Zod validation, and all REST endpoints (`users`, `categories`, `listings`, `enquiries`, `favourites`, `reports`, `notifications`, `admin`).
- Add category seeder and safe admin claim CLI script.

## Phase 9 — Frontend Tailwind & Marketplace Integration
- Add Tailwind CSS alongside existing corporate stylesheets without breaking or rebuilding existing corporate pages.
- Integrate Firebase Authentication (`AuthContext`, Login, Register, Profile, ProtectedRoute, AdminRoute).
- Build Open Marketplace pages: public browsing/search/filtering, listing detail with enquiry & WhatsApp contact, immediate-publish create/edit listing forms with validated Firebase Storage image uploads, seller dashboard, favourites, notifications, and post-publication admin moderation panel.

## Phase 10 — Verification & Deployment Readiness
- Run automated backend API/validation tests, frontend build verification, responsive UI checks (320px–1440px), and security rule review.

---

# Frontend Development Roadmap (Phase 1 Baseline — Completed)

## Phase 1 — Project setup
- Create React + Vite application.
- Add routing.
- Establish global styles, typography, colour variables, and responsive container.
- Create shared header and footer.

## Phase 2 — Core pages
- Build Home page.
- Build About page with placeholders for unconfirmed company facts.
- Build Services page.
- Build Contact page.

## Phase 3 — Commodity catalogue
- Create local sample commodity dataset.
- Build commodity cards and responsive grid.
- Add search, category filters, and no-results state.
- Add quote CTA preselection.

## Phase 4 — Forms
- Build quote enquiry form.
- Build contact form.
- Add client-side validation and accessible error states.
- Add explicit demonstration-only confirmation.

## Phase 5 — Responsive and accessibility refinement
- Test all specified viewport sizes.
- Improve keyboard navigation and focus states.
- Optimise images and page performance.
- Review contrast and semantic markup.

## Phase 6 — Final review
- Verify all copy and company facts with the owner.
- Remove development placeholders.
- Run production build and browser testing.
- Prepare deployment only after the owner approves the content and hosting approach.

## Completion definition
The frontend is complete when the acceptance criteria in `SRS_FRONTEND.md` and the checks in `TESTING_CHECKLIST.md` are satisfied.
