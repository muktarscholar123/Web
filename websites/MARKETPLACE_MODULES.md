# Marketplace Modules Specification

**Project:** MUKSAFAL Agric & Trading — Open Agricultural Marketplace  
**Version:** 2.0  
**Date:** 16 December 2026

---

## 1. Open Publishing Policy

The marketplace operates on an **open, immediate-publish model**:
- Any registered and authenticated user can publish agricultural **products** (e.g., grains, cash crops, livestock feed, seeds, fertilisers, fresh/processed produce) or **services** (e.g., haulage, tractor hire, storage, soil testing, aggregation, milling).
- Listings are created directly in `status: "active"` and appear publicly immediately upon valid submission—**no pre-publication admin approval queue**.
- Trust and safety are maintained through **post-publication moderation**: user reporting, admin review queues, instant suspension/removal of fraudulent or prohibited listings, and full `adminLogs` auditing.

---

## 2. Core Modules

### Module 1: Public Marketplace Discovery (`/marketplace`)
- **Access:** Public (no login required).
- **Features:**
  - Listing type tabs: **All**, **Products**, **Services**.
  - Category filter loaded dynamically from Firestore `categories`.
  - Keyword search across title, description, category, and location.
  - Location filter (state/city) and sorting (Newest, Price Low–High, Price High–Low).
  - Paginated responsive listing grid displaying primary photo, type badge, title, category, price/unit (or "Negotiable"), location, seller name, and save-to-favourites button.
  - Clear loading skeletons and resettable empty states.

### Module 2: Listing Detail & Contact (`/marketplace/:listingId`)
- **Access:** Public for `status === "active"` listings (owners and admins may also preview inactive/suspended listings with a clear status banner).
- **Features:**
  - Image gallery with accessible thumbnail selection and alt text.
  - Complete product/service specifications (price, unit, quantity available, category, location, posted date).
  - Public seller summary card (name, business name, location, avatar — never exposing private email).
  - **Enquiry Form:** Validated form sending buyer message + contact details to `POST /api/enquiries`, triggering a seller notification.
  - **WhatsApp Contact Button:** Opens `https://wa.me/<sanitisedNumber>?text=<encodedMessage>` in a new tab (`rel="noopener noreferrer"`) when seller has configured a WhatsApp number.
  - **Save to Favourites** toggle (prompts sign-in if guest).
  - **Report Listing** button (authenticated users) opening a structured report modal.

### Module 3: Publish & Edit Listing (`/marketplace/new`, `/marketplace/:listingId/edit`)
- **Access:** Authenticated users only (`ProtectedRoute`); Edit additionally verifies `listing.sellerId === currentUser.uid`.
- **Features:**
  - Listing type selector (`product` or `service`), category dropdown, title, description, price type (`fixed`, `per_unit`, `negotiable`), price, currency, unit, optional quantity, and state/city location.
  - Multi-image uploader (`ImageUploader`) validating JPEG/PNG/WebP MIME types, max 5 MB per file, max 6 images, previewing thumbnails, and uploading to Firebase Storage under `listings/{uid}/{listingId}/`.
  - Immediate publication upon `POST /api/listings` success with redirect to the newly published live listing page.

### Module 4: Seller Listing & Enquiry Dashboard (`/dashboard`)
- **Access:** Authenticated users only.
- **Features:**
  - **My Listings tab:** View all own listings grouped by status (`active`, `inactive`, `suspended`). Actions per listing:
    - **Edit** (`/marketplace/:id/edit`)
    - **Deactivate** (`active` -> `inactive`, hides from public search)
    - **Reactivate** (`inactive` -> `active`, immediately visible again; blocked if `suspended` by admin)
    - **Delete** (confirmation modal -> removes Firestore doc + associated Firebase Storage images)
  - **Received Enquiries tab:** View incoming buyer enquiries for own listings, mark as `read` / `replied` / `closed`, and initiate follow-up via email/phone/WhatsApp.
  - **Sent Enquiries tab:** Track enquiries submitted to other sellers.

### Module 5: User Profile, Favourites & Notifications (`/profile`, `/favourites`, `/notifications`)
- **Access:** Authenticated users only.
- **Features:**
  - **Profile (`/profile`):** Update display name, business name, phone, WhatsApp number, location, bio, and upload profile picture (`profiles/{uid}/avatar.*`).
  - **Favourites (`/favourites`):** Responsive list of bookmarked listings with one-click remove and graceful handling if a saved listing becomes inactive/removed.
  - **Notifications (`/notifications`):** Chronological feed of enquiry alerts and moderation updates with unread count badge in the header and "Mark as read" / "Mark all read" controls.

### Module 6: Post-Publication Admin Moderation (`/admin`)
- **Access:** Verified administrators only (`AdminRoute` on frontend + `requireAdmin` middleware on backend).
- **Features:**
  - **Reports Queue:** Filterable list of `open`, `under_review`, `resolved`, and `dismissed` user reports with direct listing inspection.
  - **Listing Moderation:** Suspend (`status: "suspended"`), permanently remove (`status: "removed"`), or restore (`status: "active"`) any published listing with a mandatory moderation reason.
  - **User Account Moderation:** Suspend or restore accounts engaged in repeated fraud/prohibited postings.
  - **Category Management:** Create, update, or toggle active state on marketplace `categories`.
  - **Audit Trail (`adminLogs`):** Read-only chronological log of all administrative actions.

---

## 3. Navigation Integration Plan

The existing Header preserves all corporate links and adds clean marketplace access:
- Primary links: **Home**, **About Us**, **Services**, **Commodities**, **Marketplace** (new), **Contact**
- Utility actions: **Request a Quote** CTA + **Sign In / Account Menu** (when signed in: dropdown/drawer links to *Post a Listing*, *Dashboard*, *Favourites*, *Notifications*, *Profile*, and *Admin* for verified admins).
