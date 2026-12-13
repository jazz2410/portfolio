# Tajinder Dhaliwal — Portfolio

A one-page portfolio built with Svelte, Tailwind CSS, and Vite. It introduces my interest in AI-agent automation and shares examples of my application and integration work.

## Run locally

Use Node.js 22.12+ (or a newer supported release).

```sh
npm ci
npm run dev
```

## Build and test

```sh
npm run build
npx playwright install chromium
npm test
```

The production build is `dist/index.html`. It embeds the CSS, JavaScript, fonts, and portrait, so it can be opened locally or served by any static host. Only deploy the `dist/` output, not the repository root or the source CV.

Page copy lives in `src/App.svelte`, with work history in `src/work.js`. The web portrait is derived from the supplied photo; only the employer profiles supply the public experience bullets.