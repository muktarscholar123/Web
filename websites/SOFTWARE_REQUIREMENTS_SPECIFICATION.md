# Software Requirements Specification (SRS)

**Project:** MUKSAFAL Agric & Trading Company Website & Private Admin Dashboard  
**Version:** 3.0  
**Date:** 16 December 2026  
**Stack:** React.js + Vite + Tailwind CSS | Node.js + Express.js | Firebase (Auth, Firestore, Storage, Admin SDK)

---

## 1. Introduction

### 1.1 Purpose
This SRS defines the functional, administrative, security, data, and non-functional requirements for the **MUKSAFAL Agric & Trading** corporate website and its private staff administrator dashboard.

### 1.2 Product Scope
- Public-facing 8-page corporate website presenting MUKSAFAL's company profile, agricultural products, agricultural services, quotation workflow, and contact channels.
- Standalone Node.js + Express.js backend backed by Cloud Firestore, Firebase Storage, and Firebase Admin SDK.
- Private administrator dashboard protected by Firebase Authentication and server-verified administrator claims.

### 1.3 Out of Scope
- Public user/seller registration, customer accounts, or customer dashboards.
- Third-party listings, seller profiles, ratings, favourites, or marketplace moderation.
- Shopping carts, online checkout, invoicing, or payment processing.

---

## 2. User Roles

| Role | Description |
|---|---|
| **Website Visitor / Prospective Customer** | Unauthenticated visitor browsing company info, searching products, inspecting product/service details, submitting enquiries or quote requests, and contacting MUKSAFAL by phone, email, or WhatsApp. |
| **Authorised MUKSAFAL Administrator** | Staff member authenticated via Firebase Auth and verified server-side with `admin: true` custom claim to manage products, services, enquiries, and website content. |

---

## 3. Functional Requirements

### 3.1 Public Website Navigation & Corporate Pages
- **FR-01 (Navigation):** Responsive sticky header linking to Home (`/`), About Us (`/about`), Our Products (`/products`), Our Services (`/services`), Contact Us (`/contact`), and a prominent **Request a Quote** CTA (`/request-a-quote`). Mobile menu supports keyboard navigation and `Escape` close.
- **FR-02 (Home Page):** Presents hero banner with clear CTAs ("Explore Products", "Request a Quote"), company overview, core services overview, featured MUKSAFAL products, capability highlights, and bottom CTA band.
- **FR-03 (About Us):** Presents company background, mission, vision, and guiding values, managed dynamically via `siteContent` (falling back to clearly marked placeholders where company facts are not yet supplied).

### 3.2 Our Products & Product Details
- **FR-04 (Our Products `/products`):** Displays **only** agricultural products offered by MUKSAFAL (`isPublished == true`), with keyword search, category filtering (All, Grains, Cash Crops, Livestock Feed, Processed, plus any categories present), and an accessible empty state with filter reset.
- **FR-05 (Product Fields):** Each product supports name, slug, images (1 or more), short & full description, category, structured specifications (origin, packaging, moisture/grade notes, minimum order note where confirmed), availability status (`in_stock`, `seasonal`, `upon_enquiry`, `out_of_stock`), and an Enquiry / Request a Quote action.
- **FR-06 (Product Details `/products/:slug`):** Dedicated detail view showing image gallery, category & availability badge, full description, specifications table, **Request a Quote** button (preselecting that product), **Send Product Enquiry** form, and optional **WhatsApp Contact** button when MUKSAFAL's official WhatsApp number is configured.

### 3.3 Our Services & Service Details
- **FR-07 (Our Services `/services`):** Showcases MUKSAFAL's agricultural services (Agricultural Sourcing, Bulk Commodity Trading, Supply Chain & Logistics, Quality Control & Export, plus any services added by admins), each with imagery, summary, key highlights, **View Service Details** link, and enquiry CTA.
- **FR-08 (Service Details `/services/:slug`):** Dedicated detail view presenting full service overview, process/capabilities highlights, relevant imagery, **Request a Quote** CTA, **Send Service Enquiry** form, and optional WhatsApp contact button.

### 3.4 Customer Enquiries, Quote Requests & Contact
- **FR-09 (Request a Quote `/request-a-quote`):** Validated quotation form capturing Full Name, Company/Organisation (optional), Email, Phone, Product/Service (preselected when opened from a product or service page, editable), Estimated Quantity (positive number > 0), Quantity Unit (Metric Tons / Bags / Other), Delivery Location, and Additional Notes. Submissions are validated and persisted to Cloud Firestore (`enquiries` collection with `enquiryType: "quote"`) via the Express API.
- **FR-10 (Contact Us `/contact`):** Displays MUKSAFAL's verified contact information from `siteContent` (or clear placeholders until updated by staff), quick click-to-call / email / WhatsApp actions when configured, and a general enquiry form saved to Cloud Firestore (`enquiryType: "general"`).
- **FR-11 (Graceful Local Fallback):** If backend/Firebase credentials are not yet configured during local preview, public pages gracefully render bundled sample data and clearly notify visitors when submitting enquiries instead of crashing.

### 3.5 Private Administrator Dashboard (`/admin/login`, `/admin`)
- **FR-12 (Admin Login):** Authorised staff sign in using Firebase Authentication email/password. Public registration is disabled; admin accounts are provisioned exclusively via Firebase Admin SDK (`setAdminClaim.js`).
- **FR-13 (Product Management):** Admins can add, edit, publish/unpublish, update availability status, upload/remove validated product images in Firebase Storage, and delete products.
- **FR-14 (Service Management):** Admins can add, edit, publish/unpublish, upload/remove validated service images in Firebase Storage, and delete services.
- **FR-15 (Enquiries Management):** Admins can view incoming product enquiries, service enquiries, quote requests, and general contact enquiries, filter by type/status, and update status (`new`, `reviewed`, `responded`, `archived`) with internal staff notes.
- **FR-16 (Company Website Content Management):** Admins can update basic company website details (`siteContent/company`) including company overview, mission, vision, official phone number, email address, WhatsApp number, office address, and business hours.

---

## 4. Non-Functional Requirements
- **NFR-01 (Security):** Admin routes verify Firebase ID tokens + `admin === true` custom claim on every request; service account keys stay exclusively in backend `.env`; all incoming data is validated via Zod and sanitised against XSS.
- **NFR-02 (File Upload Restrictions):** Only `image/jpeg`, `image/png`, and `image/webp` up to 5 MB are accepted in Firebase Storage, restricted strictly to verified admins.
- **NFR-03 (Responsiveness):** Zero horizontal overflow across `320px` through `1440px+` screens.
- **NFR-04 (Accessibility):** WCAG 2.1 AA contrast, semantic HTML landmarks, labelled form inputs, visible `:focus-visible` states, descriptive image `alt` text, and `prefers-reduced-motion` support.
- **NFR-05 (Preservation):** Preserve existing working corporate components, visual identity, and optimized imagery without unnecessary rewrites.
