# ClearFlow Plumbing: website template

A five-page plumbing business website built with Next.js (App Router), React,
TypeScript and Tailwind CSS, ready to deploy on Cloudflare Workers through
OpenNext. It ships as a fictional demo brand and is designed to be re-branded
for a real client in about 30 minutes.

Pages: Home, Services, About, Reviews & Projects, Contact & Free Quote.

## Quick start

Requires Node.js 20 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Local development server |
| `npm run check` | Typecheck, lint and production build in one go |
| `npm run brand:check` | Lists leftover demo content (brand name, city, sample phone, demo wording) |
| `npm run brand:check -- --strict` | Same, but fails if anything is found (use before launch) |
| `npm run preview` | Build and run locally on the Cloudflare Workers runtime |
| `npm run deploy` | Build and deploy to Cloudflare (needs `npx wrangler login` once) |

## Where things live

```
src/config/brand.ts        Name, phone, email, address, hours, colors, demo mode
src/config/site.ts         Navigation and the services list
src/config/images.ts       Every photo path and its alt text
src/config/area-map.ts     Service area names, ZIP codes and the dot map
src/config/services.ts     Services page content
src/config/home.ts         Homepage copy: service details, FAQ, feedback
src/config/projects.ts     Sample projects and feedback wall
src/config/before-after.ts Before/after comparisons
src/config/about.ts        About page content
src/components/            Page sections, grouped by page
src/app/                   Routes, API route, OG images, sitemap, robots
src/lib/                   Form validation and the OG image builder
public/images/             Photos (see src/config/images.ts for exact names)
```

## Re-branding for a client

Follow `docs/CLIENT-CUSTOMIZATION.md`. In short: edit `brand.ts`, drop in the
client's photos, update the services and service area, run
`npm run brand:check` and fix every line it reports, then deploy.

## Demo mode

This project starts as an honest demo: sample reviews, sample projects and a
fictional business, each labeled as such. The quote form validates input but
does not send it anywhere. Search engines are blocked until
`NEXT_PUBLIC_ALLOW_INDEXING=true`.

Do not launch for a real business until you have replaced every demo label,
sample review, sample project and placeholder detail with verified information.

## Quote form

`POST /api/quote` validates the request on the server and returns a demo
reference. To receive real leads, replace the block marked
`REAL DELIVERY GOES HERE` in `src/app/api/quote/route.ts` (for example send an
email through an email API, or write to a CRM) and add bot protection such as
Cloudflare Turnstile. The honeypot field stays in place.

## Deploy

See `docs/DEPLOY-CLOUDFLARE.md`.