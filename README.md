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
