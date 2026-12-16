# UI/UX Guidelines

**Project:** MUKSAFAL Agric & Trading Company Website  
**Version:** 3.0  
**Date:** 16 December 2026

---

## 1. Visual Identity
Create a clean, trustworthy, professional agricultural corporate website for **MUKSAFAL Agric & Trading**. Showcase MUKSAFAL's own agricultural products and services with authentic agricultural imagery, spacious typography, clear navigation, and straightforward enquiry paths.

## 2. Colour Palette

| Name | Hex | Tailwind Token | Usage |
|---|---|---|---|
| Deep Forest Green | `#1B4332` | `brand-forest` | Header accents, headings, primary buttons, page banners |
| Fresh Leaf Green | `#2D6A4F` | `brand-leaf` | Links, secondary accents, hover states |
| Harvest Gold | `#E9C46A` | `brand-gold` | Accent dividers, focus rings, highlight pills (paired with `#1B4332` text) |
| Off-white | `#F8F9FA` | `brand-offwhite` | Page backgrounds |
| White | `#FFFFFF` | `white` | Cards, forms, panels, admin tables |
| Dark Text | `#202A24` | `brand-ink` | Body copy |
| Muted Text | `#4A5851` | `brand-muted` | Metadata and helper labels (WCAG AA compliant) |

> Never place Harvest Gold small text on white or off-white surfaces. Pair Harvest Gold backgrounds with Deep Forest Green (`#1B4332`) text, or use Harvest Gold text on Deep Forest Green backgrounds.

## 3. Styling Strategy
- Preserve existing corporate CSS tokens and stylesheets (`variables.css`, `global.css`, `components.css`, `pages.css`) imported cleanly inside CSS layers via `src/styles/tailwind.css`.
- Use **Tailwind CSS** utility classes with custom `brand-*` theme tokens for new Product Details, Service Details, and Private Admin Dashboard views so the visual design stays 100% cohesive.

## 4. Typography & Layout
- **Headings:** `Manrope` (bold/semibold, single `<h1>` per page, clear hierarchy).
- **Body:** `Inter` with system sans-serif fallback (`line-height: 1.5–1.7`).
- **Navigation:** Clean public header (`Home`, `About Us`, `Our Products`, `Our Services`, `Contact Us`, and **Request a Quote** CTA). Do **not** clutter public navigation with customer login/register buttons; link to `/admin/login` discreetly in the footer or direct URL for MUKSAFAL staff.

## 5. Product, Service & Availability Badges
Always pair colour with concise text and icons:
- **In Stock:** Soft leaf-green badge (`Available`)
- **Seasonal:** Soft gold badge with dark forest text (`Seasonal Availability`)
- **Upon Enquiry:** Subtle neutral-green badge (`Available Upon Enquiry`)
- **Out of Stock:** Soft red-tinted badge (`Currently Unavailable`)

## 6. Responsive Breakpoints & Accessibility
- Support `320px` through `1440px+` with zero horizontal overflow.
- Single-column cards/forms on small mobile (`320px–479px`), 2-column grids on tablet (`768px–1023px`), and balanced multi-column layouts on desktop (`1024px+`).
- Semantic HTML landmarks (`header`, `nav`, `main`, `section`, `aside`, `footer`), labelled form inputs, visible `:focus-visible` outlines, descriptive `alt` text, and `prefers-reduced-motion` compliance.
