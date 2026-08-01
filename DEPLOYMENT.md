# GitHub, Cloudflare and subdomain deployment

This guide publishes BuildCalc from GitHub to Cloudflare and connects `build.easytool.me`.

## Current production setup

- GitHub repository: `https://github.com/ccjmcc/build.easytool.me`
- Cloudflare Worker: `buildcalc`
- Production branch: `main`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Custom domain: `https://build.easytool.me`

GitHub automatic deployments and the custom domain were connected on August 1, 2026. The remaining sections document how to reproduce, verify and operate the setup.

## 1. Create the GitHub repository

1. Sign in at `https://github.com/new`.
2. Repository name: `build.easytool.me`.
3. Choose **Public** unless the source must be private.
4. Do not add a README, `.gitignore` or license—the local repository already contains files.
5. Create the repository and copy its HTTPS URL.
6. In Terminal, from this project folder, run:

```bash
git remote add origin https://github.com/YOUR_GITHUB_NAME/build.easytool.me.git
git branch -M main
git push -u origin main
```

If GitHub asks for a password, use a personal access token or install and authenticate GitHub CLI. Normal account passwords are not accepted for Git operations.

## 2. Connect the GitHub repository to Cloudflare

Use Cloudflare **Workers Builds**. It connects the GitHub repository and runs a build and deploy automatically after every push to `main`.

1. Open `https://dash.cloudflare.com/`.
2. Select **Workers & Pages**.
3. Choose **Create application** and **Import a repository**.
4. Connect GitHub and select `build.easytool.me`.
5. Worker name: `buildcalc`. The name must match the generated Wrangler configuration.
6. Production branch: `main`.
7. Build command: `npm run build`.
8. Deploy command: `npx wrangler deploy`.
9. Preview deploy command: leave the default `npx wrangler versions upload`.
10. Root directory: `/`.
11. Node version: `22` or newer. If Cloudflare needs an environment variable, add `NODE_VERSION=22`.
12. Save and deploy.

The Cloudflare Vite plugin generates `dist/server/wrangler.json` and the local deploy pointer during `npm run build`. Do not hand-edit the generated file.

Official references: [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/), [build configuration](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) and [GitHub integration](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/).

## 3. Connect `build.easytool.me`

This is easiest when `easytool.me` already uses Cloudflare DNS.

1. Open the newly deployed Worker in **Workers & Pages**.
2. Open **Settings → Domains & Routes**.
3. Choose **Add → Custom domain**.
4. Enter `build.easytool.me`.
5. Confirm the zone `easytool.me` and allow Cloudflare to create the DNS record and certificate.
6. Wait until the custom domain status is **Active**.

Do not manually create an additional A or CNAME record when Cloudflare successfully creates the custom-domain record. Duplicate records can prevent activation.

If the DNS zone is hosted somewhere else, Cloudflare will show the exact CNAME target. Add that CNAME at the current DNS provider, disable proxying there if instructed, and return to Cloudflare to verify.

Official reference: [Cloudflare Worker Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/).

## 4. Verify the production release

Open and check:

- `https://build.easytool.me/`
- `https://build.easytool.me/calculators/concrete-calculator`
- `https://build.easytool.me/robots.txt`
- `https://build.easytool.me/sitemap.xml`
- `https://build.easytool.me/privacy`

Confirm the browser certificate is valid, the calculator changes instantly when inputs change, and mobile layout does not overflow.

## 5. Google Search Console

1. Open `https://search.google.com/search-console`.
2. Prefer the existing **Domain property** for `easytool.me`; it automatically includes subdomains.
3. If no Domain property exists, add `easytool.me` and verify the DNS TXT record Cloudflare asks for.
4. Submit `https://build.easytool.me/sitemap.xml` once.
5. Inspect the homepage and the concrete calculator URL, then request indexing.
6. Do not request indexing for all pages individually.

Track non-branded impressions, clicks, country and individual calculator pages over 28-day periods.

## 6. Bing Webmaster Tools

1. Open `https://www.bing.com/webmasters/`.
2. Import the verified Search Console property or add `build.easytool.me` directly.
3. Submit the same sitemap.
4. Enable IndexNow only after deployment automation is ready; the static calculator inventory does not require pinging on every visit.

## 7. Contact email

The site publishes `contact@easytool.me`. Configure it before launch:

1. Cloudflare dashboard → `easytool.me` → **Email → Email Routing**.
2. Enable Email Routing and let Cloudflare add the MX and SPF records.
3. Add custom address `contact@easytool.me`.
4. Route it to an inbox you already control and verify that destination.
5. Send a test message from another email account.

## 8. Advertising after approval

Do not add placeholder ad unit IDs. After Google approves the domain:

1. Copy the real AdSense publisher line into `public/ads.txt`.
2. Add the real AdSense client ID to the site only after consent handling is implemented.
3. In AdSense **Privacy & messaging**, publish a Google-certified consent message for the EEA, UK and Switzerland.
4. Keep ads visually separate from calculator inputs and results.
5. Never place an ad where it can be confused with Calculate, Reset, Print or supplier actions.
6. Measure page RPM, viewability and calculator completion by landing page and country.

## 9. Release workflow

Every push to `main` triggers a production deployment. Use this sequence:

```bash
npm test
git add .
git commit -m "feat: add calculator"
git push
```

For substantial changes, use a feature branch and review the Cloudflare preview deployment before merging.
