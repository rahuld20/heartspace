# The HeartSpace — Website (Phase 1)

A premium, mindful-wellness website for **The HeartSpace** — yoga, meditation and
breathwork programmes (online + in person), a wellness-essentials shop, and the
booking/enquiry flows described in the PRD.

Built as a **clean, no-build static site** (HTML + CSS + vanilla JS). You can open
it straight from the file system — no server, no npm install, no compiling.

> **Phase 2 (later):** a React + Node.js **admin panel** to manage everything here.
> This Phase-1 site is deliberately structured so its data layer can be swapped for
> real backend APIs with minimal changes (see “Connecting a backend” below).

---

## Quick start

Just open **`index.html`** in any modern browser (double-click it).

For the smoothest experience (so query-string pages like product details work
identically to production), you can optionally serve the folder:

```bash
# any one of these, from inside the heartspace/ folder
npx serve .
# or
python -m http.server 8000
```

An internet connection makes it look its best — fonts, the 3D hero library, and
photography load from CDNs. If offline, everything still works: the type falls back
to Georgia/system fonts, the 3D hero falls back to a gradient, and any missing photo
becomes an on-brand gradient. Nothing breaks.

---

## File structure

```
heartspace/
├── index.html                  # Home (with the 3D hero)
├── pages/
│   ├── programmes.html         # Sessions/workshops/retreats/online/events (filterable)
│   ├── programme-detail.html   # Single programme + booking box   (?p=slug)
│   ├── shop.html               # Wellness Essentials (filterable)
│   ├── product-detail.html     # Single product + add to cart     (?id=slug)
│   ├── cart.html               # Full cart page
│   ├── checkout.html           # Checkout (Razorpay India / Stripe international)
│   ├── about.html              # Story, vision, mission, values, teachers
│   ├── past-experiences.html   # Masonry gallery (rebuilt & working)
│   ├── blog.html               # The Journal (listing)
│   ├── blog-post.html          # Single article                   (?post=slug)
│   ├── book-demo.html          # Free group-demo enquiry form
│   ├── teach.html              # Teacher recruitment form (asks for Instagram)
│   ├── contact.html            # Contact + WhatsApp + socials
│   ├── faq.html                # Searchable, categorised accordions
│   ├── login.html              # Sign in (standalone layout)
│   ├── register.html           # Create account (standalone layout)
│   ├── dashboard.html          # Customer dashboard preview
│   └── policies/
│       ├── refund.html         # Return & Refund Policy
│       ├── privacy.html        # Privacy Policy
│       └── terms.html          # Terms of Service
└── assets/
    ├── css/
    │   ├── variables.css       # ★ DESIGN TOKENS — colours, type, spacing (edit here to re-theme)
    │   ├── base.css            # Reset, typography, layout primitives
    │   ├── components.css      # Buttons, nav, footer, cards, forms, cart drawer
    │   └── pages.css           # Section & page-specific styles + scroll animations
    └── js/
        ├── data.js             # ★ ALL MOCK CONTENT + icon set (swap for API calls later)
        ├── layout.js           # Injects the shared header + footer on every page
        ├── cart.js             # Shopping cart (localStorage) + drawer + toast
        ├── reveal.js           # Scroll-reveal, parallax, count-up, image fallback
        ├── hero3d.js           # Three.js ambient 3D hero (safe no-op if unavailable)
        ├── render.js           # Builds the card grids + detail/cart/checkout pages
        └── main.js             # Orchestrator: currency, forms, boots everything
```

**Why is the `<nav>` not in each HTML file?** It's built once in `layout.js` and
injected into every page — so you edit the menu in one place, not twenty. Each page
just declares three attributes on `<body>`:

```html
<body data-root="../"        <!-- path back to site root -->
      data-page="shop"       <!-- highlights the active nav link -->
      data-header="on-dark"> <!-- optional: white nav over a dark hero -->
```

---

## Design system

The whole look is driven by **`assets/css/variables.css`**. Change a token there and
it updates everywhere.

- **Palette — “Teal & Coral”:** a fresh, clean scheme — crisp mint-white canvas, a
  calm deep teal-green for brand/dark UI, and a warm coral accent for energy. Inspired
  by clean modern wellness references (e.g. flexifyme). The CSS tokens are `--green-*`
  (brand) and `--coral-*` (accent); a couple of legacy class names like `.btn--gold`
  simply map onto the coral accent.
- **Type:** Fraunces (display serif) + Inter (body).
- **Motion:** gentle scroll-reveals, soft parallax, a breathing 3D orb — all disabled
  automatically for visitors who prefer reduced motion.

---

## What works today (no backend needed)

- **Luxury polish** — a once-per-session brand **preloader**, a scrolling **marquee** ribbon, an **"As featured in"** press strip, a 3-step **journey** section, an **Instagram** grid, a **back-to-top** button, tactile film-grain on dark sections, and a sheen sweep on the primary CTA (all respect reduced-motion)
- **Accounts (functional demo)** — sign up / sign in / sign out, saved in the browser. Guests browse the whole site freely; an account is only required at **checkout** (with a "create account / sign in" gate that returns you to your cart). Header + dashboard reflect the signed-in user. Demo login: **ananya@heartspace.in / demo1234**. *(Client-side only for Phase 1 — real hashing/JWT come with the Phase-0 backend.)*
- Full storefront & cart (add / remove / quantity / subtotal), saved in the browser
- **Wishlist** — heart toggle on product cards + a dedicated `wishlist.html`, saved in the browser (header shows a count)
- **Global search** (header magnifier) across programmes, products and journal posts
- **Account / dashboard** entry point from the header person icon
- Currency display switch (INR ⇄ USD) with correct Indian number formatting
- Programme & product detail pages, filtering, FAQ search, forms with validation
- The complete premium visual experience (3D hero, animations, responsive design)

## Needs the Phase-0 backend to become “real”

- Actually charging cards → **Razorpay (India)** + **Stripe (international)**
- Real inventory, orders, bookings, Zoom links, accounts, email/WhatsApp

### Connecting a backend later
All content lives in **`assets/js/data.js`** as plain arrays. When the backend is
ready, replace those arrays with `fetch()` calls to your API — the rendering code in
`render.js` doesn't change. The cart's `save`/`load` helpers in `cart.js` are the only
other place to point at a server.

---

## Key requirements honoured

- ✅ Online classes accept **international payment**; **products ship India-only**
- ✅ **Book-a-demo** (group sessions) and **teacher recruitment** (with Instagram) forms
- ✅ **“Upcoming Events”** (renamed from “Upcoming Highlights”) + a dedicated **Journal/Blog**
- ✅ No teacher↔client chat
- ✅ **Past Experiences** page rebuilt and working
- ✅ Accessible: skip links, keyboard focus rings, alt text, reduced-motion support
```
