# BuildCalc

BuildCalc is a focused collection of free construction and home-improvement calculators for concrete, gravel, landscaping, paint, flooring, roofing, masonry, fencing and project measurement.

Production URL: `https://build.easytool.me`

## What ships in the first release

- 20 server-rendered calculator landing pages with unique metadata and formulas.
- 5 indexable category guides with FAQ and breadcrumb structured data for stronger topic clusters.
- A browser-side estimation engine with imperial and metric inputs.
- Editable waste, product coverage, packaging and price assumptions.
- About, methodology, privacy, terms and contact pages.
- Search-engine sitemap, robots policy, canonical URLs and structured data.
- A 1200×630 BuildCalc social preview image.
- Cloudflare-compatible output through Vinext and the Cloudflare Vite plugin.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality checks

```bash
npm test
npm run lint
```

`npm test` creates the production Cloudflare build, server-renders representative routes and verifies the calculator inventory, sitemap and robots output.

## Deployment

Follow [DEPLOYMENT.md](./DEPLOYMENT.md) for GitHub, Cloudflare, the `build.easytool.me` subdomain, email routing, Search Console and advertising setup.

## Editorial rules

1. A calculator must perform a real calculation before it is indexable.
2. Defaults must be visible and editable when products or site conditions can change them.
3. Every page must explain the formula, limitations and supplier verification step.
4. Structural, electrical and code-compliance tools require qualified technical review before publication.
5. Do not create keyword-only location pages or near-duplicate calculator pages.
