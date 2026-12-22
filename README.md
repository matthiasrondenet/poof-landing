# Poof! — landing page

Vite + React + TypeScript site for the Poof! Android app. Four static pages, in English and French (the language follows the browser, with an EN/FR switch):

- `/` home, with a sheet the visitor can color
- `/privacy/` privacy policy (matches `poof/docs/PRIVACY.md` and `poof/docs/DATA-FLOWS.md`)
- `/terms/` terms of use
- `/delete-account/` account deletion, the URL to give to Google Play

Light and dark themes follow the system setting. Brand tokens mirror the app (`poof/front/constants/tokens.ts`).

## Commands

```bash
npm install
npm run dev      # dev server
npm run build    # type-check + production build into dist/
npm run lint
```

## Content

All text lives in `src/copy/` (`home.ts`, `privacy.ts`, `terms.ts`, `deleteAccount.ts`, `common.ts`), one object per language. Contact email and the last-updated date are in `src/constants.ts`.

When the app changes what it collects, update `poof/docs/PRIVACY.md`, `poof/docs/DATA-FLOWS.md` and `src/copy/privacy.ts` together.

## Before going live

- Have the privacy policy and the terms checked by a lawyer (roadmap phase 19). They are drafts.
- Set `VITE_PLAY_URL` at build time once the Play listing exists. Until then the Play badge shows "Coming soon" and the buttons offer to email `SUPPORT_EMAIL` to be told at launch.
- Check `SUPPORT_EMAIL` and `LAST_UPDATED` in `src/constants.ts`.
- In the app, set `EXPO_PUBLIC_PRIVACY_URL` and `EXPO_PUBLIC_TERMS_URL` to the deployed `/privacy/` and `/terms/` URLs. In Play Console, use `/privacy/` as the privacy policy and `/delete-account/` as the account deletion URL.

## Deployment

Pushing to `main` deploys to GitHub Pages (`.github/workflows/deploy.yml`). The site is served from the custom domain `poof.yasd.io` (CNAME `poof` → `matthiasrondenet.github.io` at Hostinger, custom domain set in the repo's Pages settings), so the workflow builds with `VITE_BASE=/`. The domain is read from the Pages settings, not from a `CNAME` file, because the deploy uses GitHub Actions.
