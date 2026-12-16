# Frontend System Design (Phase 1 Baseline)

> **v3.0 Platform Update (16 December 2026):** Phase 1 corporate routes are preserved and extended with Product Details, Service Details, and a private staff Administrator Dashboard using **React + Vite + Tailwind CSS**, **Node.js + Express.js**, and **Firebase**. See [`SYSTEM_ARCHITECTURE.md`](./SYSTEM_ARCHITECTURE.md) and [`API_AND_BACKEND_DESIGN.md`](./API_AND_BACKEND_DESIGN.md).

## 1. Overview
The system is a client-side website. A visitor opens the site in a browser, navigates between public pages, views static/sample commodity information, and interacts with forms that run validation locally.

There is no server-side processing in this phase.

## 2. High-level structure

```text
Browser
  |
  v
React Application
  |
  +-- Shared Layout
  |     +-- Header / Navigation
  |     +-- Main Content
  |     +-- Footer
  |
  +-- Public Pages
  |     +-- Home
  |     +-- About
  |     +-- Services
  |     +-- Commodities
  |     +-- Contact
  |
  +-- Reusable Components
  |     +-- Hero
  |     +-- Service Card
  |     +-- Commodity Card
  |     +-- CTA Section
  |     +-- Form Fields
  |
  +-- Local Sample Data
  +-- Client-side Form Validation
```

## 3. Navigation and routes
Suggested routes:
- `/` — Home
- `/about` — About
- `/services` — Services
- `/commodities` — Commodities
- `/contact` — Contact
- `/request-a-quote` — Quote enquiry form

Use React Router or an equivalent routing approach. The active page should be visually indicated in the navigation.

## 4. Data approach
Use local JavaScript/JSON files for sample commodities and service content. Keep sample content separate from presentation components so that it can later be replaced by an API if the owner approves backend development.

Do not imply sample availability, prices, origins, minimum order quantities, or stock figures are live business data. Label illustrative data where necessary.

## 5. Form flow
1. Visitor opens the quote or contact form.
2. Visitor enters information.
3. Browser performs client-side validation.
4. Invalid fields show helpful inline messages.
5. If valid, show a demonstration-only message such as: “Your details have been checked in this demo. This website is not connected to a submission service yet.”
6. Do not send, store, or retain the submitted information.

## 6. Future extension boundary
A future phase may connect forms to a secure backend, but the frontend must not assume a particular backend provider. Keep form presentation and validation separate from any future submission service.
