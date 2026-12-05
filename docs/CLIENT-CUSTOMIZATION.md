# Client customization checklist

Target: about 30 minutes once you have the client's details and photos.

## 1. Collect from the client

- [ ] Business name, tagline, short description
- [ ] Phone number, email, street address, business hours
- [ ] Brand colors (or confirm the defaults) and a logo, if they have one
- [ ] Services they actually offer, and the ones they do not
- [ ] Service area: cities, neighborhoods and ZIP codes
- [ ] Real photos of their team, vehicles and finished work, with permission to use them
- [ ] Their real review profile link (Google Business Profile or similar)
- [ ] Licenses or certifications they hold, with numbers, if they want them shown

Never publish a license, certification, review, rating or years-in-business
claim the client cannot verify.

## 2. Brand and contact

- [ ] Edit `src/config/brand.ts`: name, tagline, description, phone (`display` and `e164`), email, address, hours, colors, `location`, `schemaType`, `social`
- [ ] Set `isDemo: false` and clear `demoNotice`
- [ ] Check button contrast: navy text must stay readable on the `orange` color
- [ ] Logo: replace the shapes in `src/components/ui/Logo.tsx`
- [ ] Fonts: change them in `src/app/layout.tsx` if the client has brand fonts
- [ ] Rename the project in `package.json` and the Worker `name` in `wrangler.jsonc`

## 3. Photos

- [ ] Add every file listed in `src/config/images.ts` to `public/images/`
- [ ] Add before/after pairs to `public/images/` (`before-*.jpg`, `after-*.jpg`), same angle and framing in each pair
- [ ] Update the alt text in `src/config/images.ts` and `src/config/before-after.ts` to describe the real photos
- [ ] Compress images (web-sized JPEG, roughly 150 to 400 KB each); Cloudflare Workers does not resize them for you

## 4. Services

- [ ] Edit `services` in `src/config/site.ts`
- [ ] Update the matching entries (same `id`) in `src/config/services.ts` and `src/config/home.ts`
- [ ] Remove or add services in all three files together, so links and anchors keep working

## 5. Service area

- [ ] Edit `areas` in `src/config/area-map.ts`: names, ZIP codes, notes and positions (0 to 100 on the map)
- [ ] Redraw `metroOutline` to roughly match the client's region, or ask for a different map treatment
- [ ] Area names flow to the contact page automatically

## 6. Copy and demo content

- [ ] Run `npm run brand:check` and work through every reported line
- [ ] Replace headline and body copy that still names the old brand or city
- [ ] Remove every "demo", "sample" and "illustrative" label and notice
- [ ] Replace sample feedback with real, permitted reviews, or remove the section
- [ ] Replace the sample projects and the team roles section with real ones, or remove them
- [ ] Remove the "Your verified reviews would appear here" placeholder, or connect a real review source
- [ ] Add a Privacy Policy (and Terms if needed) before collecting real leads
- [ ] Run `npm run brand:check -- --strict` until it passes

## 7. Quote form

- [ ] Connect real delivery in `src/app/api/quote/route.ts`
- [ ] Add bot protection (Cloudflare Turnstile is a good fit)
- [ ] Submit a test request and confirm it arrives where the client expects it
- [ ] Update the success message in `src/components/contact/QuoteForm.tsx` so it no longer says "demo"

## 8. SEO and launch settings

- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real domain
- [ ] Set `NEXT_PUBLIC_ALLOW_INDEXING=true` only at launch
- [ ] Check page titles and descriptions in each `page.tsx`
- [ ] Update the share-image titles in each `opengraph-image.tsx` if you changed the page headlines
- [ ] Confirm the client's Google Business Profile matches the name, address and phone on the site

## 9. Verify

- [ ] `npm run check` passes (typecheck, lint, build)
- [ ] Open each page at 390px, 768px and 1440px wide
- [ ] Click every link and call button; submit the form with good and bad data
- [ ] Open `/sitemap.xml`, `/robots.txt` and `/opengraph-image` on the deployed site
- [ ] Deploy (see `docs/DEPLOY-CLOUDFLARE.md`)