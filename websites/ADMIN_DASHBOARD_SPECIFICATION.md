# Private Administrator Dashboard Specification

**Project:** MUKSAFAL Agric & Trading Company Website  
**Version:** 3.0  
**Date:** 16 December 2026

---

## 1. Purpose & Access Model

The **Administrator Dashboard** (`/admin`) is a private, internal management console exclusively for authorised **MUKSAFAL Agric & Trading** staff.

- **No customer accounts exist.** Public visitors never see registration links or login prompts while browsing the company website.
- Staff sign in at `/admin/login` via Firebase Authentication (Email/Password).
- Access is verified server-side on every `/api/admin/*` request using Firebase Admin SDK (`decodedToken.admin === true`).

---

## 2. Dashboard Modules

### 2.1 Overview Summary
Displays live operational counts from Firestore:
- Published & total MUKSAFAL products
- Published & total MUKSAFAL services
- New (unreviewed) customer enquiries & quote requests
- Total enquiries received

### 2.2 Product Management (`Products` Tab)
Authorised staff can:
- **Add Product:** Name, auto-generated/editable slug, category (`Grains`, `Cash Crops`, `Livestock Feed`, `Processed`, etc.), short & full description, key–value specifications list, availability status (`in_stock`, `seasonal`, `upon_enquiry`, `out_of_stock`) + availability text, featured toggle, published toggle, and validated image uploads to Firebase Storage (`products/{productId}/`).
- **Edit Product:** Update any field, reorder or replace images, toggle featured or published visibility.
- **Quick Availability Update:** One-click dropdown on each product row to change availability status immediately.
- **Remove Product:** Confirmation dialog before deleting the Firestore document and cleaning up Firebase Storage images.

### 2.3 Service Management (`Services` Tab)
Authorised staff can:
- **Add Service:** Title, slug, icon selection, short & full description, bulleted service highlights, CTA button text, published toggle, sort order, and validated image uploads (`services/{serviceId}/`).
- **Edit Service:** Update text, highlights, images, order, or visibility.
- **Remove Service:** Confirmation dialog before deleting the service and associated Storage media.

### 2.4 Customer Enquiries & Quote Requests (`Enquiries` Tab)
Authorised staff can:
- View all incoming `product`, `service`, `quote`, and `general` enquiries sorted newest-first.
- Filter enquiries by type (`All`, `Quote`, `Product`, `Service`, `General`) and status (`All`, `New`, `Reviewed`, `Responded`, `Archived`).
- Inspect complete customer contact details, requested product/service, quantity/unit, delivery location, and message.
- Update enquiry status and save internal `adminNotes`.
- Quick `mailto:` / `tel:` / WhatsApp follow-up links directly from the enquiry detail drawer.

### 2.5 Basic Company Website Content (`Company Content` Tab)
Authorised staff can update basic corporate website information stored in `siteContent/company` without touching source code:
- Company overview paragraph (About page)
- Mission & vision statements (About page)
- Official phone number, email address, WhatsApp number, office address, and business hours (displayed on Contact page, Request a Quote sidebar, and shared Footer)
