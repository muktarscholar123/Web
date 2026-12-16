# Administrator Module Specification

**Project:** MUKSAFAL Agric & Trading Official Company Website  
**Version:** 3.1  
**Date:** 16 December 2026

---

## 1. Access & Design Philosophy

The Private Administrator Dashboard (`/admin`) is built strictly for authorised MUKSAFAL Agric & Trading staff. It is minimal, responsive, easy to navigate, and free from unnecessary charts or cluttered menus.

- Entry point: `/admin/login` (Firebase Authentication Email/Password + password reset).
- Protected by `AdminRoute` on the frontend and `verifyAdminToken` on every backend `/api/admin/*` and mutating route.

---

## 2. Sidebar Navigation (12 Items)

1. **Dashboard** — Overview metrics and recent administrative activity (`adminLogs`)
2. **Products** — Table of all MUKSAFAL products with quick actions
3. **Add Product** — Product creation form with multi-image Firebase Storage upload
4. **Services** — Table of all MUKSAFAL services with quick actions
5. **Add Service** — Service creation form with image upload
6. **Product Categories** — Manage `productCategories` (Add / Edit / Delete)
7. **Service Categories** — Manage `serviceCategories` (Add / Edit / Delete)
8. **Customer Enquiries** — Search, filter, inspect, update status, and add private internal notes
9. **Quote Requests** — Search, filter, inspect reference number & requirements, update status, and save follow-up notes
10. **Website Content** — Edit About Us, Why Choose MUKSAFAL, Business Highlights, and official Contact/WhatsApp/Social details (`siteContent/company`)
11. **Settings** — Admin account info, password reset trigger, and backend/Firebase status check
12. **Logout** — Signs out cleanly via Firebase Auth and redirects to `/admin/login`

---

## 3. Module Workflows

### Dashboard Overview
- **Cards:** Total Products, Available Products, Unavailable Products, Total Services, New Enquiries, Pending Quote Requests.
- **Recent Activity:** Latest actions recorded in `adminLogs` (action summary, admin email, timestamp).

### Products Management
- **Table columns:** Product image thumbnail, Product name, Category, Availability badge (with inline quick-change selector), Publication status (`Published` / `Draft`), Date added, Actions (`View`, `Edit`, `Publish/Unpublish`, `Delete`).
- **Add / Edit Product Form:** Name, auto-generated editable slug, category selector, short & full description, dynamic key–value specifications editor, packaging info, supply/quantity info, availability status & label, featured checkbox, published toggle, and multi-image uploader (preview, upload progress bar, JPG/PNG/WebP & 5 MB checks, replace/remove).

### Services Management
- **Table columns:** Service image thumbnail, Service name, Category, Publication status, Date added, Actions (`View`, `Edit`, `Publish/Unpublish`, `Delete`).
- **Add / Edit Service Form:** Service name, slug, category selector, icon choice, short & full description, dynamic service process steps, dynamic benefits list, coverage info, CTA label, featured checkbox, published toggle, and image uploader.

### Customer Enquiries & Quote Requests
- **Statuses supported:** `New`, `In Progress`, `Responded`, `Completed`, `Closed`.
- **Capabilities:** Keyword search (customer name, email, reference number, item), status filter, detail panel showing all contact & request info, status dropdown, private internal/follow-up notes editor, and quick Email / Phone / WhatsApp contact buttons.
