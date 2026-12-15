# Reusable Component Specifications

## 1. Global components

### Header
- Displays the brand wordmark/logo.
- Provides links to all public routes.
- Includes a quote CTA.
- On mobile, toggles a menu with keyboard support.
- Closes the mobile menu after route selection.

### Footer
- Displays brand identity, quick links, and approved contact details.
- Includes social links only when official links are supplied.

### PageContainer
- Applies consistent maximum width and horizontal spacing.

### PageHeading
- Displays page title and optional introductory text.

### Button
Variants: primary, secondary, outline, text.  
Sizes: small, medium, large.  
All buttons must have clear focus and disabled states.

## 2. Home components
- `HeroSection`: headline, short supporting copy, CTAs, optional image.
- `ServiceCard`: icon/image, service title, brief description, link.
- `FeaturedCommodityCard`: commodity name, image, short description, quote CTA.
- `CallToActionSection`: short conversion message and button.

## 3. Commodity components
- `CommoditySearch`: labelled search input.
- `CategoryFilter`: accessible filter buttons or select control.
- `CommodityGrid`: responsive grid.
- `CommodityCard`: approved commodity details and quote action.
- `EmptyState`: shown when search/filter returns no entries.

## 4. Form components
- `FormField`: label, control, helper text, validation message.
- `QuoteRequestForm`: quote fields and local validation.
- `ContactForm`: general enquiry fields and local validation.
- `FormNotice`: demonstration-only status notice.

## 5. Component behaviour
- Keep components focused and reusable.
- Pass content through props rather than duplicating markup.
- Avoid putting all page content into one large component.
- Use stable keys when rendering lists.
- Do not place private or sensitive information in sample data.
