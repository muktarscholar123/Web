# Interactions and Form Behaviour

## 1. Navigation
- Desktop links navigate to their matching routes.
- Mobile menu opens and closes using a visible control.
- Escape should close an open mobile menu where practical.
- Active route should be visually distinguishable.
- Quote CTA navigates to `/request-a-quote`.

## 2. Commodity search and filters
- Search should match commodity names and relevant descriptions without case sensitivity.
- Category filter options: All, Grains, Cash Crops, Livestock Feed, Processed.
- Search and category filter should work together.
- Show a no-results message when nothing matches.
- Provide a clear way to reset filters.

## 3. Quote CTA preselection
When a visitor selects “Request a Quote” from a commodity card:
- Navigate to the quote page.
- Pass the selected commodity using route state or a query parameter.
- Preselect the commodity field.
- Keep the field editable.

## 4. Quote form validation
Required: name, email, phone, commodity, quantity, delivery location.
- Validate email format.
- Quantity must be a number greater than zero.
- Show error text next to the relevant field.
- Preserve entered values while correcting errors.
- Use an accessible summary or focus the first invalid field when submission is attempted.

## 5. Contact form validation
Required: name, email, subject, message.
- Validate email format.
- Show inline validation feedback.
- Do not transmit or save the form content.

## 6. Demonstration-only submission
After valid input, show a notice such as:

> The form has passed frontend validation in this demo. It has not been sent or saved because a submission service has not been connected.

Do not display a fake ticket number, claim an email was sent, or imply the company has received the enquiry.

## 7. Other interactions
- Buttons must perform their stated action.
- External links should open the intended destination.
- Do not use dead `#` links.
- Avoid auto-playing media.
