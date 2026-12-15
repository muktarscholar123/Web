# UI/UX Guidelines

## 1. Visual direction
Create a modern agricultural trading website that feels dependable, professional, straightforward, and welcoming. Use strong photography of crops, farms, produce, storage, and logistics only when images are relevant and properly licensed.

## 2. Colour palette
| Name | Hex | Suggested use |
|---|---|---|
| Deep Forest Green | `#1B4332` | Header, headings, primary buttons |
| Fresh Leaf Green | `#2D6A4F` | Secondary accents, links |
| Harvest Gold | `#E9C46A` | Small highlights and accents |
| Off-white | `#F8F9FA` | Page backgrounds |
| White | `#FFFFFF` | Cards and form surfaces |
| Dark text | `#202A24` | Body text |

Maintain sufficient contrast. Do not use Harvest Gold for small text on a white background unless contrast is checked.

## 3. Typography
Use a clean sans-serif font such as Inter, Manrope, or a system sans-serif fallback.
- Headings: bold or semibold, clear hierarchy.
- Body: comfortable line height around 1.5–1.7.
- Buttons and labels: concise and readable.
- Avoid using too many font families or weights.

## 4. Layout
- Use a centred content container with a consistent maximum width.
- Keep consistent horizontal padding across pages.
- Use generous whitespace between sections.
- Use a consistent card radius, border, and shadow system.
- Avoid overloading the home page with too many sections.

## 5. Responsive breakpoints
Suggested breakpoints:
- Small mobile: 320–479px
- Large mobile: 480–767px
- Tablet: 768–1023px
- Desktop: 1024px and above

At mobile widths:
- Replace desktop navigation with a menu drawer or collapsible menu.
- Stack hero content and imagery vertically.
- Use one-column cards or forms where necessary.
- Make buttons and inputs comfortable to tap.
- Prevent horizontal scrolling.

At tablet widths:
- Use two-column card layouts where space permits.
- Keep navigation readable and avoid cramped menus.

At desktop widths:
- Use balanced multi-column sections.
- Keep text line lengths comfortable.
- Use a two-column hero only if it improves clarity.

## 6. Interaction states
Every interactive element should include:
- Default state
- Hover state (pointer devices)
- Keyboard focus state
- Active/selected state where applicable
- Disabled state where relevant

## 7. Accessibility
- Use semantic landmarks: `header`, `nav`, `main`, `section`, and `footer`.
- Use one clear H1 per page.
- Associate form labels with inputs.
- Do not communicate status using colour alone.
- Ensure keyboard operation and visible focus indicators.
- Provide useful alternative text for meaningful images; use empty alt text for decorative images.
- Respect reduced-motion preferences.

## 8. Motion
Use subtle transitions only. Avoid autoplay carousels, parallax effects, and distracting animation. Motion should not be required to understand the page.
