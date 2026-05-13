# Go Ride

Premium multi-page marketing site for **Go Ride** — UK private hire car rental.

Stack: Next.js 16 (App Router, React 19, React Compiler) · TypeScript · Tailwind v4 · GSAP + ScrollTrigger + SplitText · Motion (Framer Motion 12) · Lenis smooth scroll · React Three Fiber + drei (procedural 3D hero) · Resend for enquiry emails · pnpm.

## Local development

```bash
pnpm install
cp .env.local.example .env.local   # fill in RESEND_API_KEY
pnpm dev
```

The site runs at <http://localhost:3000>.

## Scripts

| Command | What it does |
|---|---|
| `pnpm dev` | Start the dev server (Turbopack) |
| `pnpm build` | Production build |
| `pnpm start` | Run the production build |
| `pnpm lint` | ESLint |

## Project structure

```
src/
├── app/                  Routes (App Router)
│   ├── (pages)/          Home, fleet, pricing, how-it-works, contact, legal
│   ├── sitemap.ts        XML sitemap
│   └── robots.ts         robots.txt
├── components/
│   ├── hero/             Hero + 3D scene (R3F)
│   ├── sections/         Home page sections
│   ├── fleet/            Fleet grid + cards + filters
│   ├── pricing/          Pricing table
│   ├── howitworks/       FAQ accordion + requirements list
│   ├── contact/          Form, cards, map
│   ├── layout/           Navbar, footer, loader, cookie banner, floating contact
│   ├── providers/        SmoothScrollProvider, PageTransition
│   ├── ui/               Section, Button, MagneticButton, SplitReveal, Marquee
│   └── seo/              JSON-LD LocalBusiness schema
├── lib/
│   ├── site.ts           Phone, email, address, social links (edit here for contact info)
│   ├── cars.ts           Fleet data — edit prices/specs here
│   ├── requirements.ts   Driver requirements + process steps
│   ├── faqs.ts           FAQ content
│   ├── testimonials.ts   Driver testimonials
│   └── actions/
│       └── submitEnquiry.ts   Server Action — Resend email send
└── types/
    ├── car.ts
    └── enquiry.ts        zod schema for the contact form
```

## Editing common things

- **Contact info / hours / social URLs** → `src/lib/site.ts`
- **Fleet, prices, specs** → `src/lib/cars.ts`
- **Driver requirements** → `src/lib/requirements.ts`
- **FAQs** → `src/lib/faqs.ts`
- **Testimonials** → `src/lib/testimonials.ts`
- **Brand colours** → `:root` block in `src/app/globals.css`

## Things that still need real assets

These all ship with placeholders today. Swap in real ones any time:

1. **Car photos** — every car points at `/public/cars/placeholder.svg`. Add real PNGs to `/public/cars/` and update each `image` field in `src/lib/cars.ts`.
2. **Logo files** — the navbar/footer render the logo with type for now. Drop SVG logo files into `/public/brand/` and wire them up in `Navbar.tsx` / `Footer.tsx`.
3. **OG image** — `/public/og/opengraph.svg` is a stylised placeholder. Export a 1200×630 PNG for best preview compatibility.
4. **Real 3D car model** — the hero uses a procedural 3D sculpture of the logo's slanted plates. Replace `src/components/hero/CarModel.tsx` with `useGLTF('/models/car.glb')` once you have a real model.
5. **Real fleet prices** — current numbers are placeholders.
6. **Real testimonials + Google Place ID** — current quotes are illustrative.
7. **Real social URLs** in `site.social` → currently `#`.

## Deploying to Vercel

1. Push the repo to GitHub.
2. Import into Vercel — root is the project directory.
3. Add env vars: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`.
4. Point `goridenw.co.uk` (apex + www) at the Vercel project.
5. Verify the Resend "from" domain (`onboarding@resend.dev` works out of the box; switch to `noreply@goridenw.co.uk` after domain DNS is set up).

## Legal

The `/privacy`, `/terms`, `/cookies` pages are sensible UK templates. **Please have a solicitor review them before production launch.**

## Reduced motion

All scroll-driven and entrance animations respect `prefers-reduced-motion`. 3D hero also falls back to a static logo on small mobile screens.
