# Frontend Testing Checklist

## 1. Routes and navigation
- [ ] Home route loads.
- [ ] About route loads.
- [ ] Services route loads.
- [ ] Commodities route loads.
- [ ] Request a Quote route loads.
- [ ] Contact route loads.
- [ ] Header links navigate correctly.
- [ ] Quote CTA opens the quote page.
- [ ] Mobile menu opens, closes, and navigates correctly.
- [ ] Footer links work.

## 2. Commodities
- [ ] Search filters sample entries.
- [ ] Category filters work.
- [ ] Search and category filters combine correctly.
- [ ] Reset/All filter restores the full list.
- [ ] No-results state is understandable.
- [ ] Commodity quote action preselects the commodity.

## 3. Forms
- [ ] Required fields are identified.
- [ ] Invalid email is rejected.
- [ ] Empty required fields show messages.
- [ ] Quantity rejects zero, negative, and non-numeric values.
- [ ] Valid forms show the demonstration-only notice.
- [ ] No form sends or stores information.
- [ ] The notice does not claim that the business received the enquiry.

## 4. Responsive checks
Test at minimum:
- [ ] 320px
- [ ] 360px
- [ ] 390px
- [ ] 768px
- [ ] 1024px
- [ ] 1280px
- [ ] 1440px

Check for horizontal overflow, overlapping content, clipped buttons, unreadable text, and broken image crops.

## 5. Accessibility and quality
- [ ] Keyboard navigation works.
- [ ] Focus indicators are visible.
- [ ] Form labels are associated with inputs.
- [ ] Images have appropriate alt attributes.
- [ ] Heading order is logical.
- [ ] Colour contrast is acceptable.
- [ ] Reduced-motion preference is respected.
- [ ] Browser console has no avoidable errors.
- [ ] Production build completes successfully.
