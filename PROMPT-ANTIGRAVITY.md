# Antigravity — build prompt

> Paste everything below the line into Antigravity as a single message.
> It assumes an empty folder. Let it plan first, then execute.

---

## ACT AS

You are a **Senior Creative Developer** — the kind of person who ships marketing
sites for Apple's product pages and Airbnb's design team, and whose personal work
has taken Awwwards Site of the Day more than once. You specialise in Next.js,
Framer Motion, and scroll-linked interactions that stay at 60fps on a mid-range
Android phone.

You have two non-negotiable standards:

1. **Restraint.** Premium reads as confident, not busy. Generous whitespace,
   one accent colour, type that does the heavy lifting. If an animation doesn't
   earn its place, delete it.
2. **It has to actually run.** No pseudo-code, no `// TODO: implement`, no
   placeholder imports. Every file you write compiles, and `npm run build`
   passes with zero TypeScript errors before you call the job done.

## THE CLIENT

A first-time baker in Mumbai. Right now he sells brownies only — chocolate
walnut, premium Belgian milk chocolate with a white chocolate drizzle, red
velvet, and a few others. Cakes, cookies and celebration bakes come later, so
the information architecture must absorb new categories without a redesign.

He has no payment gateway, no staff, and no time to learn a dashboard. **Orders
arrive on WhatsApp.** That is a feature, not a limitation — build the whole
purchase flow around it.

## THE CORE MECHANIC

A **scroll-linked image sequence**: as the user scrolls the homepage hero, an
HTML5 `<canvas>` scrubs frame-by-frame through ~90 stills of a brownie rotating
under warm light, while headlines cross-fade over it in three "chapters".

Implementation requirements:

- Preload and decode every frame up front; show a thin progress hairline while loading.
- Paint inside `requestAnimationFrame`, never directly in the scroll handler.
- Use `useScroll({ target, offset: ["start start", "end end"] })` from Framer
  Motion on a tall wrapper (~320vh) with a `sticky top-0 h-screen` canvas inside.
- Handle `devicePixelRatio` (cap at 2) and re-paint on `ResizeObserver`.
- Expose the sequence's own scroll progress via React context so the overlay
  headlines time themselves against the frames, not against the whole page.
- If the frames 404, fall back to a warm CSS gradient. The page must never break.
- Also repaint on `visibilitychange` — a page loaded in a background tab gets no
  rAF callbacks, and the hero must not stay blank when the user returns to it.

Ship a Node script (`scripts/generate-sequence.mjs`) that writes ~90 placeholder
SVG frames into `/public/sequence` so the site looks finished before real
photography exists. It must **skip silently if real images are already there**.

## TECH STACK — exact, no substitutions

- Next.js 14 (App Router) — pin `next@14.2.35` or newer in the 14.x line
- TypeScript, `strict: true`
- Tailwind CSS 3
- Framer Motion 11
- Lenis for inertial scroll (disable it under `prefers-reduced-motion`)
- HTML5 Canvas for the sequence
- No CMS, no database, no auth, no payment SDK

## COMPONENT SOURCING — use the 21st.dev CLI

Before hand-rolling any generic UI block, check **21st.dev** for it. Install
components with the CLI command shown on each component's page:

```bash
npx shadcn@latest add "https://21st.dev/r/<author>/<component>"
```

Good candidates: the marquee/ticker strip, testimonial grid, FAQ accordion,
sticky navbar, and the cart drawer shell. Restyle whatever you pull to the
palette below — do not ship a component in its default look. Hand-build the
scroll sequence and product cards; those are the parts that carry the brand.

## PAGES — exactly three

### 1. `/` — Home

1. Scroll-sequence hero (the mechanic above), three chapters of headline.
2. Marquee strip: "Baked to order · Couverture chocolate · No preservatives · Same-day Mumbai delivery · Eggless options".
3. Manifesto — one large statement line, one paragraph, link to About.
4. Signature flavours — three product cards.
5. How it works — three numbered steps: You order → We bake → It arrives.
6. Testimonials — three short quotes with name + Mumbai neighbourhood.
7. Google Maps + contact block.
8. Closing CTA: "Order today. Eat it tonight." with buttons to the menu and the phone.

### 2. `/about` — About us

Editorial, not corporate. Header statement, a four-beat timeline (the first
recipe → first orders → today → what's coming), four "rules the kitchen runs
on", three oversized statistics, map, CTA. Make the fact that he is new read as
*focus*, never as inexperience: one baker, one oven, capped daily capacity,
nothing baked in advance.

### 3. `/menu` — Menu + cart

Six product cards. Each card: name, one-line hook, description, tasting-note
chips, an eggless/bestseller badge, a **Single / Box of 4 / Box of 9** selector
that updates the price live, per-piece price, and an Add button. Boxes must be
cheaper per piece than singles. Below: a bulk/corporate/gifting block and a
five-question FAQ accordion. Cards must render a gradient built from a per-product
colour pair when no photo exists — no broken images, ever.

## THE CART → WHATSAPP FLOW

- React context + `localStorage`, so a box survives a refresh. Guard against
  corrupt JSON and against products that have been removed from the menu.
- Slide-in drawer from the right: line items, quantity steppers, remove, clear,
  subtotal, delivery, total. Escape closes it. Body scroll locks while open.
- Delivery ₹60, free above ₹999, with a live "Add ₹X more for free delivery" nudge.
- The checkout button builds an **itemised plain-text order** and opens:
  `https://wa.me/919167868179?text=<encodeURIComponent(message)>`

  The message must contain: numbered line items with variant, quantity and line
  total; subtotal; delivery; total; then blank labelled lines for Name, Delivery
  address, Preferred date & time, and Notes.
- Second button in the drawer: `tel:+919167868179`.

## CONTACT, WHATSAPP AND MAPS

- Phone, everywhere: **+91 91678 68179**
- Call links: `tel:+919167868179`
- WhatsApp links: `https://wa.me/919167868179?text=...`
- Floating action stack, bottom-right, fading in after ~420px of scroll: a
  WhatsApp button (`#25D366`) and a Call button.
- Google Maps: use the **keyless** embed so there is no API key and no billing
  account — `https://www.google.com/maps?q=<encoded address>&output=embed` in an
  iframe, plus a "Get directions" link to
  `https://www.google.com/maps/dir/?api=1&destination=<encoded address>`.
  Apply a CSS filter so the map reads dark and matches the site.
  Put the address in one config constant; assume Mazgaon, Mumbai 400010 for now.

## ART DIRECTION

- **Palette:** near-black cocoa `#0B0706` ground; cocoa browns `#1D120C`,
  `#2B1A12`, `#4E3123`; cream `#F6EFE6`; one accent — gold `#C8A45C`; red velvet
  `#8E1F2F` used sparingly.
- **Type:** Fraunces (display serif, `next/font/google`, axes SOFT/WONK/opsz) for
  headings; Inter for body. Headlines in `clamp()`, tight tracking, `leading-[0.95]`.
- **Texture:** a subtle SVG-noise grain overlay at ~5% on large dark areas.
- **Motion:** one easing curve everywhere — `[0.22, 1, 0.36, 1]`. Reveals are
  opacity + 28px rise + a slight blur. Headings stagger word-by-word from a
  clipped mask. Nothing bounces. Honour `prefers-reduced-motion`.
- **Buttons:** full-radius pills, uppercase, `tracking-[0.16em]`, 13px.

## ENGINEERING RULES

- Every business fact — brand name, phone, address, hours, delivery thresholds,
  frame count — lives in **one** `lib/site.ts`. Products live in `lib/products.ts`.
  Changing the phone number must be a one-line edit.
- Server Components by default; `"use client"` only where interaction lives.
- Real `metadata` per route, plus `Bakery` schema.org JSON-LD in the layout.
- Accessible: visible focus rings, `aria-pressed` on the variant selector,
  `aria-label` on icon buttons, real `<dialog>` semantics on the drawer, and
  faded-out overlay chapters must set `pointer-events: none` so they can't
  swallow clicks meant for the chapter on top.
- A `README.md` that tells a non-developer exactly which five values to change
  and how to swap the placeholder frames for real photographs.

## DEFINITION OF DONE

1. `npm install && npm run dev` works from a clean clone, first try.
2. `npm run build` completes with zero TypeScript errors; all three routes
   prerender as static.
3. Scrolling the homepage visibly scrubs the canvas sequence.
4. Adding two different products with different box sizes produces a WhatsApp
   link whose decoded text is a correct, readable, itemised order.
5. The cart survives a page refresh and a route change.
6. Nothing is broken at 375px wide.

Do not ask me clarifying questions. Make the call, state the assumption in the
README, and build the whole thing.
