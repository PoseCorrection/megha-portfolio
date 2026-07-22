# Free Deployment

The site is a static Parcel build. It can be hosted free on common static platforms.

## Build locally

```bash
npm install
npm run dev
npm run build
```

Production files are generated in `dist/`.

## Recommended: Cloudflare Pages

- Framework preset: Parcel
- Build command: `npm run build`
- Output directory: `dist`
- Node version: 22 or a supported newer LTS

## Alternative: Netlify

The included `netlify.toml` already defines the build command and output folder.

## Alternative: Vercel

- Framework preset: Other
- Build command: `npm run build`
- Output directory: `dist`

## GitHub Pages

The package build uses a relative public URL, so the site can also work from a repository subpath. A workflow is not included to keep the kit simple; add one only when GitHub Pages is selected.

## Contact

The contact action uses `mailto:`. There is no server, form database, or paid service to maintain.
