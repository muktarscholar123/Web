# Website Modules Specification

**Project:** MUKSAFAL Agric & Trading Official Company Website  
**Version:** 3.1  
**Date:** 16 December 2026

---

## 1. Public Navigation Structure

### Main Header Links
1. **Home** (`/`)
2. **About Us** (`/about`)
3. **Our Products** (`/products` — `/commodities` redirects/aliases seamlessly)
4. **Our Services** (`/services`)
5. **Request a Quote** (`/request-a-quote` — prominent CTA)
6. **Contact Us** (`/contact`)

### Footer Links
- Brand wordmark & company summary
- Quick Links (`Home`, `About Us`, `Request a Quote`, `Contact Us`)
- Product Links (links to `/products` and top product detail pages)
- Service Links (links to `/services` and core service detail pages)
- Contact Information (phone, email, office address, business hours, WhatsApp link when configured)
- Social links (rendered only when official URLs are populated in `siteContent`)
- Legal & Staff Links (`Privacy Policy`, `Terms of Use`, discreet `Admin Portal` link to `/admin/login`)

---

## 2. Page-by-Page Functional Modules

### Page 1: Home (`/`)
- **A. Hero Section:** Strong agricultural headline, concise introduction, agricultural photography, **Explore Our Products** button (`/products`), and **Contact Us** button (`/contact`).
- **B. Company Introduction:** Brief factual overview + **Read More** button (`/about`).
- **C. Featured Products:** Selected MUKSAFAL products with image, name, short description, and **View Details** button (`/products/:slug`) — zero cart/buy buttons.
- **D. Our Services:** Selected MUKSAFAL services with image, title, short description, and **Learn More** button (`/services/:slug`).
- **E. Why Choose MUKSAFAL:** Editable strengths and business values from `siteContent`.
- **F. Business Highlights:** Relevant company capabilities and operational highlights (zero invented numbers or unverified claims).
- **G. Call to Action:** Encourages visitors to explore products, request a quotation, or contact MUKSAFAL.

### Page 2: About Us (`/about`)
- Company introduction, editable company background placeholder, mission, vision, core values, business objectives, our approach to agricultural trading, and why customers work with MUKSAFAL—supported by agricultural photography.

### Page 3: Our Products (`/products`)
- Displays only published MUKSAFAL products.
- Features: real-time keyword search, editable category filter buttons, clear filters button, responsive product grid, pagination / load-more control, availability badges, **View Details** button, and **Enquire About This Product** button (directs to quote/enquiry form with product preselected).

### Page 4: Product Details (`/products/:slug`)
- Displays main image + selectable thumbnail gallery, category & availability status badge, full description, structured specifications table, packaging information, supply/quantity information, **Request a Quote** CTA (preselected), reusable **Enquire About This Product** form (auto-populated), and prefilled **WhatsApp** contact button (when confirmed WhatsApp number is configured).

### Page 5: Our Services (`/services`)
- Showcases published MUKSAFAL services with image, title, short description, benefits summary, coverage info, **Learn More** (`/services/:slug`), and **Enquire About This Service** actions.

### Page 6: Service Details (`/services/:slug`)
- Dedicated detail page with title, relevant image, full description, service delivery process steps, benefits list, coverage information, **Request a Quote** CTA, reusable **Enquire About This Service** form (auto-populated), and prefilled **WhatsApp** contact link.

### Page 7: Request a Quote (`/request-a-quote`)
- Fields: Full Name, Business/Organisation (optional), Email, Phone, Product or Service Requested (preselected from query param or route state, editable), Quantity Required, Unit of Measurement, Delivery or Service Location, Preferred Timeframe (optional), Additional Requirements.
- Validates required fields, prevents duplicate submissions during submit, displays loading spinner, stores securely in Cloud Firestore `quoteRequests` via `POST /api/quotes`, and displays confirmation with the server-generated unique reference number (plus optional WhatsApp follow-up link with reference number prefilled).

### Page 8: Contact Us (`/contact`)
- Displays MUKSAFAL contact details from `siteContent` (clearly marked placeholders until updated by admin), prefilled WhatsApp button when confirmed number exists, reusable Contact Enquiry form submitting to `POST /api/enquiries`, and an embedded map section rendered only when a verified address/map URL is supplied.

### Legal Pages (`/privacy-policy`, `/terms-of-use`)
- Clean, readable corporate policy pages tailored to MUKSAFAL Agric & Trading's enquiry-only website (editable placeholders noted where company legal details apply).
