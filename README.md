# Megha Khandelwal — Portfolio

A one-page portfolio for Megha Khandelwal, Social Media & Content Manager.
Static site, dark editorial theme, no backend. React 19 · Parcel · Framer Motion ·
handcrafted CSS.

## Develop

Requires Node 20.19+.

```bash
npm ci
npm run dev        # Parcel dev server, usually http://localhost:1234
```

## Build

```bash
npm run build      # production output to dist/
npm run check      # verify lockfile portability, then build
```

## Edit

- Copy, metrics, projects, experience — `src/data/portfolio.js`
- Theme tokens and layout — `src/styles/global.css`

## Deploy (free)

The build is fully static. `netlify.toml` is preconfigured; or use Cloudflare
Pages (`NODE_VERSION=22`, output `dist`). See `docs/DEPLOYMENT.md`.
