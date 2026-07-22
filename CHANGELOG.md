# Changelog

## 1.0.1 — Portable handoff repair

- Replaced all private OpenAI-internal package tarball URLs in `package-lock.json` with public `registry.npmjs.org` URLs.
- Added a project-level public npm registry setting in `.npmrc`.
- Replaced `motion/react` wrapper imports with direct `framer-motion` imports. Parcel 2.16.4 incorrectly tree-shook the wrapper's `motion` export in development, causing `motion` to be undefined at runtime.
- Made `framer-motion` a direct pinned dependency and removed the redundant `motion` wrapper package.
- Added `npm run verify:portability` and made it part of `npm run check`.
- Removed automatic browser opening from `npm run dev`.
