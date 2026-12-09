# WILDROAM — project handover

WILDROAM ("Find Your Wild") is a **fictional** outdoor company, built by Compass Digital as a portfolio concept.
The site joins three services under one brand: a camping gear shop, campsite booking requests and outdoor
guide requests. A six-step planner ties them together.

It is a static front end with no backend. **No order, booking or guide request is placed, paid for, held or
confirmed by this site.** Each form builds a summary that the visitor sends themselves by WhatsApp or email,
or copies.

## Files

| Path | What it is |
|---|---|
| `index.html` | Every section and dialog (one page) |
| `style.css` | All styles. Breakpoints at 1180, 980, 860 and 600 px; reduced-motion rules at the end |
| `script.js` | `CONFIG`, all sample data, and every interaction |
| `assets/img/` | 70 Unsplash photos, each as WebP in two widths (see `CREDITS.md`) |
| `assets/og.jpg` | 1200×630 social preview, cropped from the hero photo |
| `assets/favicon.svg` | Original tent mark |
| `CREDITS.md` | Photographer, source link, licence and use for every photo |

There is no build step. Any static host works. To preview locally, run `python3 -m http.server` in this folder.

When you change `style.css` or `script.js`, raise the `?v=` number on both links in `index.html` so browsers
fetch the new file.

## Before a real launch: fill in `CONFIG`

`CONFIG` is at the top of `script.js`, and every field is empty on purpose.

| Key | Effect when set | While empty |
|---|---|---|
| `whatsapp` | Digits only, e.g. `94770000000`. WhatsApp buttons open a chat with this number | `wa.me/?text=` asks the visitor to choose a chat |
| `email` | Email buttons address this inbox | Email opens with no recipient |
| `phone`, `address` | Shown in the footer | Footer shows "— to be added" placeholders |
| `instagram` | Full URL. Adds a social link | No social link is shown |

The handoff panels explain the empty state to visitors ("Demo note: …"). When `whatsapp` or `email` is set,
that note switches to the normal wording on its own.

## Sample data: replace it all before a real launch

Everything below lives in `script.js`. All of it is illustrative.

- **`PRODUCTS`.** 14 products across 10 `CATEGORIES`. Names, prices (LKR, labelled "sample price") and notes
  are invented. The photos are stock images, not the products.
- **`DESTINATIONS`.** 8 fictional campsites. Regions, difficulty, activities, "what to bring" and preparation
  notes are illustrative, not safety advice. `pos` places each pin on the conceptual SVG map.
- **`GUIDES`.** 6 fictional profiles with stock photos of models. No licence, qualification, certification,
  membership or years of experience is claimed. Keep it that way unless you have real, verified details.
- **`ARTICLES`.** 7 short Field Journal pieces. They are general and carry no safety claims.
- **`ADVENTURES`.** 6 trip types used by the planner. They drive which destinations and gear categories are
  suggested first.

## How the flows work

| Flow | Where | Result |
|---|---|---|
| Gear shop | `#shop`, product dialog, gear bag drawer, checkout dialog | Order request summary: "Your gear order request is ready. The shop will need to confirm product availability and order details." |
| Campsites | `#campsites` (filters, map, list), destination dialog, `#book` | Booking request with arrival and departure from a range calendar: "Your preferred camping dates are ready to request. The campsite team will need to confirm availability." |
| Guides | `#guides`, guide dialog, `#guide-request` | Guide request with a start date and an optional end date: "This is a guide request. The guide or adventure team will need to confirm the details." |
| Planner | `#plan`, 6 steps | One trip enquiry covering adventure, destination, dates, guide, suggested gear and the gear bag |

**Storage.** Two `localStorage` keys keep state in the visitor's browser and nowhere else:
`wildroam-cart-v1` holds the gear bag and `wildroam-plan-v1` holds the planner. Nothing is sent to a server.

**Calendar.** The calendar is the `RangeCal` class. Weeks start on Monday, past dates are disabled, and
departure must fall after arrival. It shows two months on wide screens and one month at 860 px and below.

**Handoff.** Every summary says it is a request, not a reservation. A summary is cleared as soon as its form
changes or fails validation, so a stale summary is never shown.

## Not implemented (needs a real business or backend)

- Payments, stock levels, live availability, real reservations or holds
- Order and booking storage, admin tools, email notifications
- Campsite facility filters, because there is no real facility data and inventing it would be misleading
- A real map. The SVG map is a labelled conceptual overview, not to scale and not for navigation
- Reviews, ratings, guide credentials, certifications or safety statistics. None are shown, because none exist
- Real privacy and terms pages. The footer dialogs are labelled placeholders

## Accessibility and motion

- Native `<dialog>` elements are used for every overlay. Focus returns to the opener when one closes, and
  Escape closes it.
- Forms use labels and inline errors (`aria-invalid`, `aria-describedby`), and focus moves to the first problem.
- Calendar days are buttons with full-date labels, and past days are disabled.
- `prefers-reduced-motion` turns off scroll reveals, the hero animation and smooth scrolling.

## Deployment

- Repository: https://github.com/Compass-Digital-SL/compass-camping (branch `main`)
- Vercel project: `compass-camping` (team scope `nuvira2`), deployed with the Vercel CLI. There is no Git
  integration, so a push does not deploy. Run `vercel deploy --prod --scope nuvira2` from this folder.
