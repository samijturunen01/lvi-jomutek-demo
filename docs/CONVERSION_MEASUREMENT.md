# Conversion measurement – LVI Jomutek Oy

No analytics, pixels or cookies are active in the demo. The code already calls `track()` (safe
no-op) on the events below; an approved analytics tool (GA4 via the starter's consent-gated
provider, or a privacy-friendly alternative) can be connected after the customer decides.

## Metrics

- **Primary:** qualified quote requests (form submissions that the company confirms as real project inquiries) + phone calls from the site.
- **Secondary (micro-conversions):** `form_start`, `phone_click`, `email_click`, `cta_click` (location + label), `directions_click`, `service_interest` (service page views), reference filter use.
- Never counted as sales: clicks, form starts or submissions. Confirmed bookings/contracts and revenue are tracked by the company, not the website.

## Events in the code

| Event | Where | Parameters |
|---|---|---|
| `cta_click` | hero, header, mobile bar, CTA bands, selector (`situation` + segment), service pages | `location`, `label` |
| `phone_click` | every `PhoneLink` (header, hero, cards, people, footer, mobile bar) | `location` (no number sent) |
| `email_click` | every `EmailLink` | `location` |
| `directions_click` | contact page | `location` |
| `form_start`, `form_validation_error`, `form_submit_success` | quote form (starter `useForm`) | form id, number of invalid fields |

No personal data in events (starter sanitiser).

## Baseline

No lab speed baseline was measured for the demo (Prompt §15). The old site's traffic and inquiry
volume are unknown; ask the customer for a rough monthly number of web inquiries and calls before
launch to compare after 3 months.

## Optimisation opportunities after launch

- Hero headline variants (service-led vs. trust-led).
- CTA wording: "Pyydä tarjous" vs. "Lähetä urakkalaskentapyyntö" for builders.
- Form completion rate per customer type; whether phone should be required.
- Which segment tab is opened most; reorder accordingly.
- Reference filter usage → add photos/case pages for the most viewed categories.
