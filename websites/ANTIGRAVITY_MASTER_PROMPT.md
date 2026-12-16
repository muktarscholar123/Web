# Antigravity Master Prompt — MUKSAFAL Frontend Website (Phase 1 Archive)

> **Superseded for v3.0 Company Website & Admin Dashboard (16 December 2026):** This prompt governed the completed Phase 1 static frontend baseline. All v3.0 development follows the MUKSAFAL company showcase website + private staff administrator dashboard using **Node.js + Express.js + Firebase (Auth, Firestore, Storage, Admin SDK)** as defined in [`PROJECT_OVERVIEW.md`](./PROJECT_OVERVIEW.md), [`SYSTEM_ARCHITECTURE.md`](./SYSTEM_ARCHITECTURE.md), and [`AUTHENTICATION_AND_SECURITY.md`](./AUTHENTICATION_AND_SECURITY.md).

You are an experienced frontend developer and UI/UX designer. Build a polished, professional, fully responsive public-facing website for **MUKSAFAL Agric & Trading** using the documentation in this project folder.

## Critical scope instruction
Build the FRONTEND ONLY. Do not create or connect a backend, database, API, Firebase project, authentication system, admin dashboard, email service, or persistent form storage. Do not add features outside the documented scope.

## Technology
Use React with Vite. Use React Router for page navigation. Use either Tailwind CSS or well-structured CSS; choose one approach and apply it consistently. Use reusable components and maintainable code.

## Required pages
1. Home
2. About
3. Services
4. Commodities
5. Request a Quote
6. Contact

## Required design
Use the documented colour palette:
- Deep Forest Green `#1B4332`
- Fresh Leaf Green `#2D6A4F`
- Harvest Gold `#E9C46A`
- Off-white `#F8F9FA`

Create a clean, modern agricultural trading identity. The website must look professional on phones, tablets, and desktop screens. Use consistent spacing, readable typography, high-quality relevant imagery, and clear calls to action. Do not overcrowd the pages or use excessive animations.

## Required functionality
- Responsive navigation with a mobile menu.
- Home page hero and clear calls to action.
- About page with company information placeholders where facts have not been supplied.
- Services page covering Agricultural Sourcing, Bulk Commodity Trading, Supply Chain & Logistics, and Quality Control & Export.
- Commodities page with local sample data, search, category filters (All, Grains, Cash Crops, Livestock Feed, Processed), and a no-results state.
- Commodity cards with a Request a Quote action.
- Quote form with the documented fields, client-side validation, and commodity preselection when opened from a commodity card.
- Contact page with approved contact detail placeholders and a locally validated enquiry form.
- Shared footer with working internal links.

## Form behaviour — very important
Forms are frontend demonstrations only. Validate fields in the browser and show a clear notice that the information has NOT been sent or saved because no submission service is connected. Never show a fake reference number. Never claim an email was sent or that MUKSAFAL received the enquiry.

## Content integrity
Do not invent company statistics, years of experience, customers, partners, certifications, export destinations, office addresses, phone numbers, prices, or stock claims. Use clearly identifiable placeholders for missing facts. Label sample commodity data as illustrative until confirmed.

## Code quality
- Build reusable components.
- Keep page content and sample data separate.
- Use semantic HTML and accessible labels.
- Include visible keyboard focus states.
- Ensure there is no horizontal overflow at 320px and above.
- Use meaningful image alt text.
- Avoid dead links and nonfunctional buttons.
- Keep the folder structure clean and readable.
- Ensure `npm run dev` and `npm run build` work.

## Working method
1. Inspect all project documentation before coding.
2. Implement the shared layout and routes first.
3. Build each page according to `SITE_MAP_AND_PAGE_SPECIFICATIONS.md`.
4. Apply the design rules in `UI_UX_GUIDELINES.md`.
5. Implement the interactions in `INTERACTIONS_AND_FORM_BEHAVIOUR.md`.
6. Test against `TESTING_CHECKLIST.md`.
7. Fix errors and verify the production build.

Do not skip documentation requirements. If company information is missing, leave a clear placeholder and ask the owner rather than inventing it.
