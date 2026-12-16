# UI/UX Guidelines

**Project:** MUKSAFAL Agric & Trading Corporate Website & Open Agricultural Marketplace  
**Version:** 2.0  
**Date:** 16 December 2026

---

## 1. Visual Direction
Maintain a dependable, modern, straightforward agricultural trading identity across both the existing corporate website and the integrated Open Agricultural Marketplace. Keep pages clean, uncluttered, and easy to scan on mobile, tablet, and desktop screens.

## 2. Colour Palette

| Name | Hex | Tailwind Token | Usage |
|---|---|---|---|
| Deep Forest Green | `#1B4332` | `brand-forest` | Header accents, primary headings, primary CTAs, dark banners |
| Fresh Leaf Green | `#2D6A4F` | `brand-leaf` | Links, hover states, secondary badges, active states |
| Harvest Gold | `#E9C46A` | `brand-gold` | Accent dividers, focus rings, highlight badges (with dark `#1B4332` text) |
| Off-white | `#F8F9FA` | `brand-offwhite` | Main page backgrounds |
| White | `#FFFFFF` | `white` | Cards, modals, forms, drawers |
| Dark Text | `#202A24` | `brand-ink` | Body copy |
| Muted Text | `#4A5851` | `brand-muted` | Supporting labels, metadata (WCAG AA compliant) |
| Error Red | `#B42318` | `red-700` | Inline form errors, destructive warnings, moderation alerts |

> Maintain WCAG 2.1 AA contrast. Never place Harvest Gold text directly on a white or off-white background; pair Harvest Gold surfaces with Deep Forest Green (`#1B4332`) text or use Harvest Gold on Deep Forest Green backgrounds.

## 3. Styling Strategy (Preserving Existing CSS + Adding Tailwind CSS)
- Existing corporate stylesheets (`src/styles/variables.css`, `src/styles/global.css`, `src/styles/components.css`, `src/styles/pages.css`) remain intact so all six existing corporate pages continue rendering identically without regressions.
- **Tailwind CSS** is integrated alongside the existing design tokens using custom theme mappings (`brand-forest`, `brand-leaf`, `brand-gold`, `brand-offwhite`, `brand-ink`, `brand-muted`) so all new marketplace, authentication, dashboard, and admin UI components use consistent Tailwind utility classes while matching the exact corporate visual language.

## 4. Typography
- **Headings:** `Manrope` (semibold/bold, clean hierarchy, one `<h1>` per page).
- **Body & UI Controls:** `Inter` with system sans-serif fallback (`line-height: 1.5–1.7`).
- **Prices & Quantities:** Tabular numerals (`tabular-nums`) for clean alignment in listing cards and tables.

## 5. Marketplace UI Patterns

### Listing Cards
- Consistent `4:3` image aspect ratio (`object-cover`) with graceful agricultural placeholder graphic when a seller omits photos.
- Clear badge distinguishing **Product** vs. **Service** and category label.
- Prominent price + unit (or `Negotiable`), state/city location, and seller display name.
- Accessible favourite toggle button (`aria-pressed`) without triggering parent card navigation.

### Status Badges (Never Colour Alone)
Always combine icon + concise text + colour contrast:
- **Active:** Leaf green tint + checkmark icon (`Active — Live`)
- **Inactive:** Neutral slate tint + pause icon (`Inactive — Hidden`)
- **Suspended:** Red tint + alert icon (`Suspended by Admin`)

### Image Uploader
- Clear file guidelines upfront (`JPG, PNG, or WebP — up to 5 MB each, max 6 images`).
- Instant client-side type/size validation before upload starts, per-file upload progress indicator, thumbnail preview, and remove button.

### Enquiry & WhatsApp Actions
- Primary **Send Enquiry** form + clearly labelled **Chat on WhatsApp** action button (shown only when the seller provided a WhatsApp number).
- Explicit inline validation errors, disabled submitting state with spinner, and clear confirmation banners.

## 6. Responsive Breakpoints
- **Small mobile:** `320px–479px` (single-column cards/forms, collapsible filter drawer, min 44px tap targets, zero horizontal overflow)
- **Large mobile:** `480px–767px`
- **Tablet:** `768px–1023px` (2-column listing grids, side-by-side form fields)
- **Desktop:** `1024px–1440px+` (3-column marketplace grid, filter sidebar/bar, balanced 2-column listing detail and dashboard layouts)

## 7. Accessibility & Motion
- Semantic landmarks (`header`, `nav`, `main`, `section`, `aside`, `footer`), logical heading hierarchy, and keyboard-accessible modals/drawers (`Escape` closes, focus returns to trigger).
- Visible focus indicators (`:focus-visible`) on every button, link, input, and tab.
- Respect `prefers-reduced-motion: reduce`; use subtle hover/focus transitions only.
