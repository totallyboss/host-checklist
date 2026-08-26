# Host Checklist

A checklist web app for meeting host/co-host setup duties. Tap an item to
mark it done; tap again to undo. Progress is saved in the browser
(`localStorage`), so it's still there if you close the tab or reload.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Outputs a static site to `dist/` — no server required, it's plain
HTML/CSS/JS.

## Deploy to GitHub Pages

This repo includes a GitHub Actions workflow
(`.github/workflows/deploy.yml`) that builds and deploys `dist/` to GitHub
Pages on every push to `main`. To turn it on:

1. In the repo, go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the **Actions** tab).

The site will be published at `https://<owner>.github.io/host-checklist/`.
The Vite `base` path in `vite.config.ts` is already set to
`/host-checklist/` to match that URL — update it if the repo is ever
renamed.
