# UI/UX Guidelines

**Project:** MUKSAFAL Agric & Trading Official Company Website  
**Version:** 3.1  
**Date:** 16 December 2026

---

## 1. Visual Brand Identity
MUKSAFAL Agric & Trading presents a dependable, modern corporate agricultural trading identity—never an e-commerce store or marketplace grid. Every visual choice communicates agriculture, quality, reliability, growth, and professionalism.

### Brand Colour Palette

| Role | Name | Hex | Tailwind Token |
|---|---|---|---|
| Primary Brand | Deep Forest Green | `#1B4332` | `brand-forest` |
| Secondary Brand | Fresh Leaf Green | `#2D6A4F` | `brand-leaf` |
| Highlight / Accent | Harvest Gold | `#E9C46A` | `brand-gold` |
| Page Background | Off-white | `#F8F9FA` | `brand-offwhite` |
| Content Surface | Pure White | `#FFFFFF` | `white` |
| Primary Text | Dark Charcoal | `#202A24` | `brand-ink` |
| Secondary Text | Muted Slate Green | `#4A5851` | `brand-muted` |

> Never use Harvest Gold for small text on white/off-white backgrounds; pair Harvest Gold surfaces with Deep Forest Green (`#1B4332`) text or use Harvest Gold on Deep Forest Green banners.

## 2. Styling Architecture
- Existing corporate stylesheets (`variables.css`, `global.css`, `components.css`, `pages.css`) are preserved inside CSS Cascade Layers via `src/styles/tailwind.css` so existing corporate pages keep rendering identically while Tailwind CSS v4 utilities power detail views, enquiry cards, and the responsive Administrator Dashboard.

## 3. Design Discipline
- **Do:** Consistent spacing, crisp agricultural photography with `4:3` or `16:10` frames, restrained card border radius (`8px–12px`), clear CTAs ("Explore Our Products", "View Details", "Enquire About This Product", "Request a Quote"), subtle hover transitions, and high WCAG 2.1 AA contrast.
- **Avoid:** Cart/Buy buttons, excessive animations, busy gradients, cluttered card overlays, overly rounded bubbles, or invented statistics/certifications.

## 4. Responsiveness & Accessibility
- Zero horizontal overflow at `320px`, `360px`, `390px`, `768px`, `1024px`, `1280px`, and `1440px` across both public pages and the Administrator Dashboard.
- Semantic HTML landmarks (`header`, `nav`, `main`, `section`, `aside`, `footer`), single `<h1>` per page, labelled inputs, visible `:focus-visible` outlines, descriptive `alt` text, and `prefers-reduced-motion` compliance.
