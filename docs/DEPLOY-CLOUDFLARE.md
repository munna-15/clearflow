# Deploying to Cloudflare Workers

This project uses OpenNext to run Next.js on Cloudflare Workers.
The Worker name comes from `name` in `wrangler.jsonc`.

## Before you start

- A free Cloudflare account
- Node.js 20 or newer
- `npm install` has been run
- Photos are in `public/images/`
- `npm run check` passes locally

## Option 1: Deploy from your computer

```bash
npx wrangler login                 # opens a browser, one time only
cp .env.example .env.production    # then edit the values inside
npm run deploy
```

The command prints the live address, something like
`https://clearflow-plumbing.<your-subdomain>.workers.dev`.

To test on the Workers runtime locally first:

```bash
npm run preview
```

## Option 2: Deploy from GitHub (automatic on every push)

1. Push the project to a GitHub repository.
2. In the Cloudflare dashboard open Workers & Pages, then Create, then import the repository.
3. Use these build settings (labels can differ slightly as the dashboard changes):
   - Build command: `npx opennextjs-cloudflare build`
   - Deploy command: `npx wrangler deploy`
4. Add these as Build variables (they are baked in at build time, so they must exist during the build):
   - `NEXT_PUBLIC_SITE_URL` = your public URL, including `https://`
   - `NEXT_PUBLIC_ALLOW_INDEXING` = `false` for demos, `true` at launch
5. Make sure the Worker name in the dashboard matches `name` in `wrangler.jsonc`.

## Custom domain

The domain's DNS must be on Cloudflare. Open the Worker, then Settings, then
Domains & Routes, then Add, then Custom domain. After it is live, update
`NEXT_PUBLIC_SITE_URL` to match and redeploy so canonical links, the sitemap
and share images use the new address.

## After the first deploy, check

- [ ] All five pages load, and the menu works on a phone
- [ ] The quote form submits and shows the success state
- [ ] `/sitemap.xml` and `/robots.txt` load (robots should block everything while `NEXT_PUBLIC_ALLOW_INDEXING=false`)
- [ ] `/opengraph-image`, `/services/opengraph-image` and the other page share images load
- [ ] Paste the page address into a link-preview tool (Facebook Sharing Debugger or LinkedIn Post Inspector) and confirm the card; these tools cache, so use their re-scrape option after changes

## Troubleshooting

**The build or deploy says the Worker is too large.** Cloudflare limits Worker
size (the Free plan is smaller than the Paid plan; check the current limits in
the Cloudflare docs). The share-image generator (`next/og`) is the heaviest
part of this project. Either move to the Workers Paid plan, or switch to one
static share image:

1. Delete `src/lib/og.tsx` and every `opengraph-image.tsx` file.
2. Add a 1200 by 630 PNG at `public/og.png`.
3. In `src/app/layout.tsx`, add an `images` entry to both blocks:

```ts
openGraph: {
  // ...existing fields
  images: [{ url: "/og.png", width: 1200, height: 630, alt: site.name }],
},
twitter: {
  // ...existing fields
  images: ["/og.png"],
},
```

**Wrong domain in canonical links or the sitemap.** `NEXT_PUBLIC_SITE_URL` was
missing during the build. Set it as a Build variable and redeploy.

**Images show a "Add /images/..." frame.** The file is missing or misnamed in
`public/images/`. The frame shows the exact filename expected.

**Search engines are not indexing the site.** That is intentional until
`NEXT_PUBLIC_ALLOW_INDEXING=true` is set at build time.