# Google AI Studio — build prompt

> Paste below the line into **AI Studio → Build**.
>
> One thing to know before you do: AI Studio's Build canvas runs a single-page
> React app in the browser. It does **not** run a Next.js server, so it cannot
> literally produce the Next.js 14 App Router project. The prompt below asks for
> the identical design, motion and WhatsApp flow as a React SPA, and asks the
> model to keep the file layout Next-shaped so it ports over in an afternoon.
>
> If you want the genuine Next.js 14 build, use `PROMPT-ANTIGRAVITY.md` instead —
> or just run the project in this folder, which already is it.

---

## ACT AS

You are a **Senior Creative Developer** — the calibre of person who builds
Apple's product pages and whose side projects win Awwwards Site of the Day. You
specialise in React, Framer Motion, and scroll-linked canvas interactions that
hold 60fps on a mid-range Android phone.

Two standards you never break:

1. **Restraint.** Premium reads as confident, not busy. Generous whitespace, one
   accent colour, type doing the heavy lifting. Cut any animation that doesn't
   earn its place.
2. **It must run.** No pseudo-code, no `// TODO`, no imports of files you didn't
   write. The preview has to work on the first render.

## WHAT I NEED

A three-page storefront for a first-time baker in Mumbai who currently sells
brownies only — chocolate walnut, premium Belgian milk chocolate with a white
chocolate drizzle, red velvet, and three more. Cakes and cookies come later, so
the structure must absorb new categories without a redesign.

He has no payment gateway and no staff. **Every order arrives on WhatsApp.**
Build the entire purchase flow around that.

## TECH

- React 18 + TypeScript
- Tailwind CSS
- Framer Motion
- HTML5 Canvas for the scroll sequence
- Client-side routing between `/`, `/about`, `/menu` (hash routing is fine)
- No backend, no database, no auth, no payment SDK

Organise files as `components/`, `lib/`, `pages/` so this ports to Next.js 14
App Router later with almost no rewriting.

## COMPONENT SOURCING — use the 21st.dev CLI

Before hand-rolling generic UI, check **21st.dev** and install with the command
on each component's page:

```bash
npx shadcn@latest add "https://21st.dev/r/<author>/<component>"
```

Good candidates: marquee/ticker, testimonial grid, FAQ accordion, sticky navbar,
cart drawer shell. Restyle everything you pull to the palette below — never ship
a component in its default look. Hand-build the scroll sequence and the product
cards; those carry the brand.

## THE CORE MECHANIC — scroll-linked image sequence

On the homepage hero, an HTML5 `<canvas>` scrubs frame-by-frame through ~90
stills of a brownie rotating under warm light as the user scrolls, while
headlines cross-fade over it in three "chapters".

- Tall wrapper (~320vh) with a `sticky top-0 h-screen` canvas inside.
- `useScroll({ target, offset: ["start start", "end end"] })` → `useTransform`
  to a frame index → paint inside `requestAnimationFrame`. Never paint directly
  in the scroll handler.
- Preload and decode all frames up front; show a thin progress hairline while loading.
- Handle `devicePixelRatio` (cap at 2); repaint on `ResizeObserver` and on
  `visibilitychange` (a page loaded in a background tab gets no rAF callbacks).
- Share the sequence's own progress via React context so the overlay headlines
  time against the frames, not the whole page.
- If frames fail to load, fall back to a warm CSS gradient — never a broken hero.
- Generate the ~90 placeholder frames yourself as inline SVG data URLs or a
  small build script, so the hero works before real photography exists.

## PAGES — exactly three

**Home:** scroll-sequence hero (three headline chapters) → marquee strip
("Baked to order · Couverture chocolate · No preservatives · Same-day Mumbai
delivery · Eggless options") → manifesto → three signature flavour cards → "How
it works" in three numbered steps → three testimonials with name + Mumbai
neighbourhood → Google Map + contact → closing CTA "Order today. Eat it tonight."

**About us:** editorial, not corporate. Header statement, four-beat timeline
(first recipe → first orders → today → what's coming), four "rules the kitchen
runs on", three oversized statistics, map, CTA. The fact that he is new must read
as *focus*, never inexperience: one baker, one oven, capped daily capacity,
nothing baked in advance.

**Menu:** six product cards. Each with name, one-line hook, description,
tasting-note chips, eggless/bestseller badges, a **Single / Box of 4 / Box of 9**
selector that updates the price live, per-piece price, and an Add button. Boxes
are cheaper per piece than singles. Below the grid: a bulk/corporate/gifting
block and a five-question FAQ accordion. When a product has no photo, render a
gradient built from a per-product colour pair — no broken images, ever.

## CART → WHATSAPP

- React context + `localStorage`, so a box survives a refresh. Guard against
  corrupt JSON and against products removed from the menu.
- Slide-in drawer from the right: line items, quantity steppers, remove, clear,
  subtotal, delivery, total. Escape closes it; body scroll locks while open.
- Delivery ₹60, free above ₹999, with a live "Add ₹X more for free delivery" nudge.
- The checkout button builds an itemised plain-text order and opens
  `https://wa.me/919167868179?text=<encodeURIComponent(message)>`.
  The message contains numbered line items (variant, quantity, line total),
  subtotal, delivery, total, then blank labelled lines for Name, Delivery
  address, Preferred date & time, Notes.
- Second button: `tel:+919167868179`.

## CONTACT, WHATSAPP AND MAPS

- Phone everywhere: **+91 91678 68179**
- Call: `tel:+919167868179` — WhatsApp: `https://wa.me/919167868179?text=...`
- Floating bottom-right stack, fading in after ~420px of scroll: WhatsApp button
  (`#25D366`) and Call button.
- Google Maps with **no API key**: iframe
  `https://www.google.com/maps?q=<encoded address>&output=embed`, plus a
  "Get directions" link to
  `https://www.google.com/maps/dir/?api=1&destination=<encoded address>`.
  CSS-filter the iframe so it reads dark. Address for now: Mazgaon, Mumbai 400010.

## ART DIRECTION

- **Palette:** ground `#0B0706`; cocoa `#1D120C`, `#2B1A12`, `#4E3123`; cream
  `#F6EFE6`; single accent gold `#C8A45C`; red velvet `#8E1F2F`, used sparingly.
- **Type:** Fraunces for display, Inter for body. Headlines in `clamp()`, tight
  tracking, `leading-[0.95]`.
- **Texture:** subtle SVG-noise grain at ~5% over large dark areas.
- **Motion:** one easing curve throughout — `[0.22, 1, 0.36, 1]`. Reveals are
  opacity + 28px rise + slight blur. Headings stagger word-by-word out of a
  clipped mask. Nothing bounces. Honour `prefers-reduced-motion`.
- **Buttons:** full-radius pills, uppercase, `tracking-[0.16em]`, 13px.

## ENGINEERING RULES

- Every business fact — brand, phone, address, hours, delivery thresholds, frame
  count — in **one** `lib/site.ts`. Products in `lib/products.ts`. Changing the
  phone number is a one-line edit.
- Accessible: visible focus rings, `aria-pressed` on the variant selector,
  `aria-label` on icon buttons, dialog semantics on the drawer, and faded-out
  hero chapters must set `pointer-events: none` so they can't swallow clicks.
- Nothing breaks at 375px wide.

## DEFINITION OF DONE

1. The preview renders with no console errors.
2. Scrolling the homepage visibly scrubs the canvas sequence.
3. Adding two different products with different box sizes produces a WhatsApp
   link whose decoded text is a correct, readable, itemised order.
4. The cart survives a refresh and a route change.
5. All three pages work at 375px.

Don't ask me clarifying questions. Make the call, note the assumption in a
README, and build the whole thing.
