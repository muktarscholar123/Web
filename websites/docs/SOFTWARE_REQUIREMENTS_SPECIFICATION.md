# Software Requirements Specification (SRS)

**Project:** MUKSAFAL Agric & Trading Official Company Website  
**Version:** 3.1  
**Date:** 16 December 2026

---

## 1. Scope & Roles

### In Scope
- Responsive corporate website presenting MUKSAFAL's own agricultural products and services.
- 8 primary public pages (`Home`, `About Us`, `Our Products`, `Product Details`, `Our Services`, `Service Details`, `Request a Quote`, `Contact Us`) plus `Privacy Policy` and `Terms of Use`.
- Separate Node.js + Express.js backend backed by Cloud Firestore, Firebase Storage, and Firebase Admin SDK.
- Private administrator login and dashboard for authorised MUKSAFAL staff.

### Explicitly Excluded
- Marketplace features, third-party sellers, seller registration, customer accounts, shopping carts, checkout, online payments, and order processing.

### Roles
- **Public Visitor / Prospective Customer:** Browses all published products/services, searches and filters products, views details, submits enquiries and quote requests, and contacts MUKSAFAL via phone, email, or WhatsApp without logging in.
- **Authorised Administrator:** Staff user authenticated via Firebase Auth and verified server-side via Firebase Admin SDK (`admin === true` claim + `administrators/{uid}` record) with access to `/admin`.

---

## 2. Public Website Functional Requirements

- **FR-01 (Navigation & Footer):** Header navigation with Home, About Us, Our Products, Our Services, Request a Quote, and Contact Us plus accessible mobile menu. Footer includes logo, description, quick links, product links, service links, contact info, social links (only when supplied), Privacy Policy, Terms of Use, copyright, and discreet Staff Admin link.
- **FR-02 (Home Page):** Includes Hero ("Explore Our Products" + "Contact Us"), Company Introduction ("Read More" -> About Us), Featured Products (image, name, short description, "View Details"), Our Services (image, title, short description, "Learn More"), Why Choose MUKSAFAL, Business Highlights (no invented metrics), Call to Action, and Footer.
- **FR-03 (About Us):** Includes Company introduction, background, mission, vision, core values, business objectives, approach to agricultural trading, and why customers work with MUKSAFAL—all editable via `siteContent` with clearly labelled placeholders where company facts are pending.
- **FR-04 (Our Products `/products`):** Displays published MUKSAFAL products with search, administrator-editable product category filters, clear filters button, responsive grid, pagination / load-more, View Details, and Enquire About This Product actions.
- **FR-05 (Product Details `/products/:slug`):** Displays main image, additional image gallery, full description, category, specifications, packaging info, supply/quantity info, availability status badge, Enquire About This Product button (auto-identifying the product), inline reusable enquiry form, and WhatsApp link (when configured).
- **FR-06 (Our Services `/services`):** Displays published MUKSAFAL services with image, title, short description, service benefits, coverage info, Learn More, and Enquire About This Service actions.
- **FR-07 (Service Details `/services/:slug`):** Displays title, relevant image, full description, service process, benefits, coverage information, and an enquiry button/form automatically identifying the selected service.
- **FR-08 (Request a Quote `/request-a-quote`):** Captures Full Name, Business/Organisation (optional), Email, Phone, Product or Service Requested (auto-preselected), Quantity Required, Unit of Measurement, Delivery/Service Location, Preferred Timeframe (optional), and Additional Requirements. Validates all fields, shows loading state, prevents duplicate submissions, saves to Cloud Firestore `quoteRequests`, and returns a unique reference number (`MUK-QT-YYYYMMDD-XXXX`).
- **FR-09 (Contact Us `/contact`):** Displays company name, editable office address/phone/email/WhatsApp/business hours placeholders (never invented), prefilled WhatsApp links when confirmed number exists, reusable enquiry form saved to Cloud Firestore `enquiries`, and map container only when a confirmed office address/coordinates are supplied.

---

## 3. Private Administrator Dashboard Requirements

- **FR-ADM-01 (Admin Login & Auth):** Firebase Auth email/password login at `/admin/login`, password reset, logout, and server-side token + role verification on every protected API endpoint.
- **FR-ADM-02 (Overview):** Displays total products, available products, unavailable products, total services, new enquiries, pending quotation requests, and recent activity (`adminLogs`).
- **FR-ADM-03 (Product & Service CRUD):** Add, edit, delete, feature, publish/unpublish, update availability, and upload/replace/delete validated product & service images via Firebase Storage.
- **FR-ADM-04 (Category Management):** Add, edit, and delete `productCategories` and `serviceCategories`.
- **FR-ADM-05 (Enquiries & Quote Requests Management):** Search, filter, inspect full customer details, update statuses (`New`, `In Progress`, `Responded`, `Completed`, `Closed`), and save private internal follow-up notes.
- **FR-ADM-06 (Website Content & Settings):** Update company overview, background, mission, vision, objectives, trading approach, and official contact details (`siteContent`).

---

## 4. Non-Functional, Security & SEO Requirements

- **NFR-SEC-01:** Verify Firebase ID tokens via Firebase Admin SDK; never trust frontend-supplied admin roles; enforce admin checks in Express because Admin SDK bypasses Firestore Rules.
- **NFR-SEC-02:** Validate and sanitise all incoming payloads (Zod + HTML stripping), enforce rate limiting on public forms, restrict image uploads to JPEG/PNG/WebP <= 5 MB, and keep service account credentials strictly in backend environment variables.
- **NFR-UX-01:** Zero horizontal overflow from `320px` to `1440px+`, WCAG 2.1 AA contrast, semantic HTML, visible `:focus-visible`, and `prefers-reduced-motion` support.
- **NFR-SEO-01:** Unique page titles, dynamic meta descriptions, Open Graph metadata, descriptive slug URLs, `public/sitemap.xml`, `public/robots.txt`, Organization JSON-LD structured data, image `alt` text, and lazy loading.
