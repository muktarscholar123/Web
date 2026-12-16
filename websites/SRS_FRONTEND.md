# Software Requirements Specification (Frontend — Phase 1 Baseline)

> **v2.0 Platform Update (16 December 2026):** Phase 1 (the corporate frontend baseline below) is complete and preserved. For the full v2.0 platform integrating the Open Agricultural Marketplace with **Firebase (Auth, Firestore, Storage, Admin SDK)** and a separate **Node.js + Express.js** backend, see [`SOFTWARE_REQUIREMENTS_SPECIFICATION.md`](./SOFTWARE_REQUIREMENTS_SPECIFICATION.md).

**Project:** MUKSAFAL Agric & Trading Web Platform  
**Version:** 1.0 (Phase 1 Baseline)  
**Date:** 15 December 2026  
**Scope:** Responsive public-facing corporate frontend baseline

## 1. Introduction

### 1.1 Purpose
The website will introduce MUKSAFAL Agric & Trading, explain its agricultural trading and supply services, present commodities, and make it easy for prospective customers and partners to view contact information and prepare an enquiry.

### 1.2 Product scope
The deliverable is a responsive website interface implemented as a frontend application. It includes page navigation, reusable UI components, static/sample content, client-side interactions, and client-side form validation.

### 1.3 Out of scope
The following are not part of this phase:
- Database or persistent data storage.
- Backend/API development.
- User accounts, login, or admin dashboard.
- Sending emails or notifications.
- Processing payments or orders.
- Live commodity inventory, pricing, or availability.
- Saving comments, enquiries, or quote requests.
- Integration with Firebase or another cloud service.

## 2. Users
- **Prospective buyers:** want to understand products, sourcing capability, and how to request a quotation.
- **Suppliers and partners:** want to understand the company and its services.
- **General visitors:** want company information and contact details.

## 3. Functional requirements

### FR-01: Website navigation
The application shall provide a clear navigation menu linking to Home, About, Services, Commodities, and Contact pages. A prominent “Request a Quote” call-to-action shall be available.

### FR-02: Home page
The home page shall introduce the company, communicate its agricultural trading focus, highlight key services and selected commodities, and provide clear calls to action.

### FR-03: About page
The About page shall present the company overview, mission, vision, values, and other company information supplied and approved by the owner.

### FR-04: Services page
The Services page shall describe:
- Agricultural Sourcing
- Bulk Commodity Trading
- Supply Chain & Logistics
- Quality Control & Export

Only services confirmed by the company should be represented as active offerings.

### FR-05: Commodities page
The Commodities page shall present commodity cards using approved sample content. Each card may show name, category, description, origin, packaging, and availability text where confirmed. The interface shall include category filters and a search field.

### FR-06: Quote enquiry interface
The website shall provide a quote enquiry form with fields for:
- Full name
- Company/organisation
- Email
- Phone
- Commodity
- Estimated quantity
- Quantity unit (metric tons or bags)
- Delivery location
- Additional notes

The form shall validate required fields and email format in the browser. In this frontend-only phase, it shall not transmit or persist data.

### FR-07: Contact page
The Contact page shall display approved contact information and a general enquiry form. The form shall validate required fields locally and display a clear demonstration-only confirmation.

### FR-08: Responsive layout
The website shall adapt to mobile, tablet, and desktop screen sizes, including screens as narrow as 320 CSS pixels.

### FR-09: Footer
The footer shall contain key navigation links, approved contact details, and copyright text.

### FR-10: Accessibility
The interface shall use semantic HTML, keyboard-accessible controls, visible focus states, appropriate labels, and sufficient colour contrast.

## 4. Non-functional requirements
- Use a modern component-based frontend framework, preferably React with Vite.
- Use reusable components and maintainable CSS or Tailwind CSS.
- Avoid horizontal overflow at supported viewport sizes.
- Optimise images and avoid unnecessarily large assets.
- Provide clear loading, empty, and no-results states where relevant.
- Keep interactions predictable and provide visible feedback.
- Target WCAG 2.1 AA practices where reasonably achievable.
- Use consistent page titles and meaningful link text.

## 5. Design direction
Suggested palette:
- Deep Forest Green: `#1B4332`
- Fresh Leaf Green: `#2D6A4F`
- Harvest Gold: `#E9C46A`
- Off-white: `#F8F9FA`

The visual style should feel professional, trustworthy, agricultural, clean, and modern. Avoid excessive animation, clutter, and unsupported claims.

## 6. Acceptance criteria
The frontend phase is acceptable when:
1. All specified pages and routes render correctly.
2. Navigation and calls to action work.
3. Commodity search and category filtering work on the local sample dataset.
4. Forms validate inputs and clearly explain that they are demonstration-only.
5. Layout works at mobile, tablet, and desktop widths.
6. No backend or database dependency is required to run the website.
7. No unverified company metrics, certifications, client names, or claims are invented.
