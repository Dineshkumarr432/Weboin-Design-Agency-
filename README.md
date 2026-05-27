# FORMA Studio — Design Agency Homepage

A modern, responsive design agency homepage built with **Next.js 14 (App Router)**, **Tailwind CSS**, and clean component architecture.

---

## Live Demo

> Deploy to Vercel with one click — see setup below.

---

## Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| Next.js | 14.2 | Framework (App Router) |
| React | 18 | UI library |
| Tailwind CSS | 3.3 | Utility-first styling |
| Next/Image | built-in | Optimized image loading |
| Next/Font | built-in | Google Fonts (zero layout shift) |

---

## Features

- **Hero** — Animated rotating headline, stat strip, and marquee ticker
- **Services** — 4 cards with hover-invert effect (light → dark on hover)
- **Portfolio** — Responsive grid with hover overlays and image zoom
- **Contact** — Form with client-side validation and success state
- **Dark Mode** — Toggle in the navbar, persisted via CSS class on `<html>`
- **SEO** — Metadata exported from `layout.jsx` (title, description, Open Graph)
- **Animations** — Scroll-triggered reveal animations using IntersectionObserver
- **Responsive** — Mobile-first; hamburger nav on small screens

---

## Project Structure

```
design-agency/
├── app/
│   ├── globals.css       # Global styles, CSS variables, grain texture, marquee
│   ├── layout.jsx        # Root layout with fonts + SEO metadata
│   └── page.jsx          # Main page — composes all sections
│
├── components/
│   ├── Navbar.jsx        # Sticky nav with dark mode toggle + mobile menu
│   ├── Hero.jsx          # Hero with rotating words, stats, scroll hint
│   ├── Services.jsx      # 4 service cards with hover states
│   ├── Portfolio.jsx     # 5-project grid with hover overlays
│   ├── Contact.jsx       # Form with validation and success message
│   └── Footer.jsx        # Simple footer with nav links
│
├── public/               # Static assets (favicon, etc.)
├── tailwind.config.js
├── next.config.js
└── package.json
```

---

## Setup Instructions

### 1. Clone and install

```bash
git clone https://github.com/YOUR_USERNAME/design-agency.git
cd design-agency
npm install
```

### 2. Run development server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### 3. Build for production

```bash
npm run build
npm start
```

---

## Deploying to Vercel

1. Push the repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your repo
4. Vercel auto-detects Next.js — just click **Deploy**

No environment variables needed for the base version.

---

## Design Decisions

- **Color palette** — Warm cream/ink with a rust accent. Intentionally avoids the cliché purple-on-white AI aesthetic.
- **Typography** — `Playfair Display` (editorial serif for headings) paired with `DM Sans` (clean, readable for body). Google Fonts loaded via `next/font` for zero layout shift.
- **No UI library** — All components are hand-written with Tailwind. This keeps bundle size low and the code readable.
- **Animations** — CSS-only where possible. `IntersectionObserver` for scroll reveals instead of a heavy animation library.
- **Form** — Client-side validation only (no backend). To wire it up, replace the `setTimeout` in `Contact.jsx` with a real API call (e.g. Resend, Formspree, or a Next.js API route).

---

## Customisation

| What | Where |
|---|---|
| Agency name / tagline | `Hero.jsx` + `layout.jsx` |
| Services | `services` array in `Services.jsx` |
| Portfolio projects | `projects` array in `Portfolio.jsx` |
| Colors | CSS variables in `globals.css` |
| Fonts | `layout.jsx` imports |

---

## Assumptions

- Portfolio thumbnails use Unsplash URLs for demo purposes. Replace with real project images in production.
- Contact form does not send emails in this demo — wire it up with Resend / Nodemailer in `/app/api/contact/route.js`.
- Dark mode state is in-memory (resets on page refresh). Persist it with `localStorage` if needed.
