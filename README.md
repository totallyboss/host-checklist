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

### Custom domain

The site is configured for `checklist.wellingtoneast.org` via
`public/CNAME` (copied into `dist/` on build) and `vite.config.ts`'s
`base: '/'`. To finish wiring it up:

1. With your DNS provider for `wellingtoneast.org`, add a **CNAME**
   record: host `checklist`, value `<owner>.github.io`.
2. In **Settings → Pages**, the custom domain field should pick up
   `checklist.wellingtoneast.org` from the `CNAME` file after the next
   deploy (or enter it there manually).
3. Once DNS resolves, tick **Enforce HTTPS** in the same settings page.

If the custom domain is ever removed, delete `public/CNAME` and set
`base` back to `/host-checklist/` so asset paths match the
`<owner>.github.io/host-checklist/` URL instead.
