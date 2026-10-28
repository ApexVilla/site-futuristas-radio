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
npm run build -- --outDir /path/outside/dist
SECURITY_DIST=/path/outside/dist npm run test:build
E2E_ORIGIN=http://127.0.0.1:<port> npm run test:e2e   # a local server serving that build
```

`npm run build` runs `scripts/build.mjs`: the client build, an SSR build and a
pre-render that writes one HTML file per route (`<route>/index.html`, plus
`404.html`). It also generates `sitemap.xml`, `robots.txt`, `llms.txt`,
`llms-full.txt` and `.well-known/security.txt`. On this server `dist/` is the
live production docroot, so the script refuses to write there unless
`ALLOW_LIVE_DIST=1` is set.

Tailwind 3 is compiled by PostCSS into the local CSS bundle, and the fonts are
self-hosted through `@fontsource`. Pages load no third-party resources. There
is no backend: the orientation form opens the official WhatsApp with a prepared
message, and nothing is stored on the site.

`postcss-selector-parser` is overridden to 7.1.6 because the legacy version
required by Tailwind 3 is affected by GHSA-rj75-hqrm-r3gf. The build and browser
checks validate this compatibility; remove the override when the parent
dependency supports a patched version itself.

Development and preview bind to `127.0.0.1`. For remote development, use an SSH
tunnel to that loopback port. Production serves `dist/` through Nginx.

Audit evidence, limits and the publication/rollback procedure:
[security audit 2026-10-24](docs/security-audit-2026-10-24.md) and
[full site audit 2026-10-28](docs/auditoria-2026-10-28/README.md).
