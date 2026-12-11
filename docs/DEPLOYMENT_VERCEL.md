# Vercel Deployment Instructions

Prajna is a pure static client-side PWA requiring zero backend servers, zero databases, and zero paid APIs.

## Repository Configuration (`vercel.json`)

The included `vercel.json` configures:
1. **SPA Routing Rewrite**: All routes (`/(.*)`) rewrite to `/index.html` so React Router paths (`/subjects/polity`, `/progress`, etc.) work on direct reload.
2. **Service Worker Cache Header**: `/sw.js` is served with `Cache-Control: public, max-age=0, must-revalidate` so browsers reliably detect PWA updates.
3. **Manifest MIME Type**: `/manifest.webmanifest` is served with `application/manifest+json`.

## Steps to Deploy on Vercel

1. Push the repository to GitHub, GitLab, or Bitbucket (or deploy directly via `npx vercel`).
2. In Vercel Dashboard, select **Add New Project** and import the repository.
3. Confirm build settings (auto-detected from `package.json`):
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. No environment variables or secrets are required.
5. Click **Deploy**. Once live, open the HTTPS URL in Chrome/Edge/Safari to test PWA installation and offline caching.
