<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1hkfziOXzF3E_CaDGEkqLg2Mk1q6SYcfB

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Run the app:
   `npm run dev`

This static site does not need an API key. Keep private keys out of frontend
configuration and browser bundles; any future authenticated integration must
keep its private credentials on a backend.

To check that the Vite configuration does not inject private API keys:
`npm run test:security`

## Production build and checks

Use the committed lockfile with Node.js 22.12 or later:

```sh
npm ci --ignore-scripts --no-audit --no-fund
npx --no-install tsc --noEmit
npm run test:security
npm run build
npm run test:build
```

Tailwind 3 is compiled by PostCSS into the local CSS bundle. The browser no
longer needs a Tailwind CDN script or an ESM CDN import map. Google Fonts is
still an external stylesheet. Supabase was an unused dependency; these demo
forms keep state only in the current page and do not save or send submissions.

`postcss-selector-parser` is overridden to 7.1.6 because the legacy version
required by Tailwind 3 is affected by GHSA-rj75-hqrm-r3gf. The build and browser
checks validate this compatibility; remove the override when the parent
dependency supports a patched version itself.

Development and preview bind to `127.0.0.1`. For remote development, use an SSH
tunnel to that loopback port. Production serves `dist/` through Nginx.

Audit evidence, limits and the publication/rollback procedure:
[security audit 2026-10-24](docs/security-audit-2026-10-24.md).
