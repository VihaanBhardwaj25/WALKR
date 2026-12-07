# WALKR

A concept for an on-demand, live-tracked dog-walking service in Bengaluru. It is modelled on Urban Company's managed-marketplace playbook.

- **`docs/WALKR_BUSINESS_MODEL.md`** covers micro-market density, the WALKR Certified trust engine, unit economics, retention, add-ons, competitive positioning and a 90-day launch plan.
- **`/`** is the landing page: kinetic hero with a live walk preview, scroll-driven product showcase, pricing toggle and trust bento grid.
- **`/app`** is a clickable demo with no backend:
  - booking flow (dog → length → walker → confirm)
  - live GPS walk simulation with HUD, activity feed, Message and SOS sheets
  - walker app view with earnings, zone and an SOP checklist

## Run

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run build` | Next.js production build |
| `npm run typecheck` | TypeScript, no emit |
| `npm run lint` | ESLint (Next core-web-vitals + TypeScript) |
| `npm run build:artifact` | Vite single-file build of the same components with hash routing (`#demo`, `#demo-live`) → `dist-artifact/index.html` |

`/app?live=1` (or `#demo-live` in the single-file build) opens straight into a walk in progress.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Motion (`motion/react`), and Lucide icons.

The map is a hand-built SVG of a stylised Indiranagar. It has no tile server or token, so it works offline and inside sandboxed hosts.

## Layout

```
src/lib/          data (sample dogs, walkers, routes), route math, walk simulation hook, formatters
src/components/ui/        glass, buttons, segmented control, bottom sheet, magnetic hover
src/components/landing/   hero, showcase, pricing, trust bento, nav, footer
src/components/demo/      app frame (side panel / draggable sheet), map, booking, live tracker, walker view
artifact/                 Vite entry for the single-file build
```

All walkers, dogs, prices and earnings are sample data.
