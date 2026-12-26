# WorkQuoteLab Deployment Instructions

## Stack Note
This project is built with **React 19, Vite 8, TypeScript, and Tailwind CSS v4** (matching the AI Studio preview environment) and outputs fully static assets into `./dist`.

## Local Build
```bash
bun install --frozen-lockfile
# Or, if using npm (due to vite 8 / esbuild 0.25 peerOptional mismatch):
# npm install --legacy-peer-deps
npm run lint
npm run build
```

## GitHub Pages Deployment
1. Push this repository to GitHub with default branch `main`.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds `./dist` and deploys automatically.
4. `public/CNAME` sets the custom domain to `www.workquotelab.online`.
5. `public/404.html` handles deep-link redirects for SPA routes on GitHub Pages.
6. `public/sitemap.xml` and `public/robots.txt` are copied directly into the published root.

## Contact Form Email Delivery Setup
Because GitHub Pages serves static files only, live contact form email delivery to `subhanrajput5222@gmail.com` requires connecting an external HTTPS form provider (or your own serverless endpoint):

1. Choose a provider that forwards form POST requests as JSON to `subhanrajput5222@gmail.com`, such as:
   - **Formspree** (`https://formspree.io/f/<your-form-id>`)
   - **Web3Forms** or **FormSubmit** (verify your email address inside the provider dashboard)
   - A custom HTTPS endpoint (`https://.../api/contact`)
2. Set `VITE_CONTACT_ENDPOINT` to that HTTPS endpoint URL:
   - **Local testing**: copy `.env.example` to `.env.local` and set `VITE_CONTACT_ENDPOINT="https://..."`.
   - **GitHub Pages CI**: add `VITE_CONTACT_ENDPOINT` as a GitHub Repository Secret or Variable and pass it into the `Build` step inside `.github/workflows/deploy.yml`.
3. Only HTTPS endpoints (or same-origin `/api/` routes) are accepted by `src/lib/contact.ts`.
4. After configuring and deploying, send a real test message through `/contact/` and confirm arrival in `subhanrajput5222@gmail.com` before considering automated delivery live.
5. While `VITE_CONTACT_ENDPOINT` is blank, the form validates inputs and provides a pre-filled `mailto:subhanrajput5222@gmail.com` link without falsely claiming an email was sent.

