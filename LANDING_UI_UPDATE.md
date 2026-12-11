# WAVE — Monochrome Landing UI Upgrade

This update is based on WAVE_Complete_Website_Admin_Renovated(1).zip, the actual available source archive. All original admin console files, configuration and bootstrap files are byte-identical. This is NOT the previously prepared live-admin integration package; if you have a newer version with real admin integration, apply the UI-only patch to that version instead, reviewing app.routes.ts and app.component.ts for any conflicts. Do not replace a connected version with the older-base full ZIP.

## Run
Use the Node versions declared in package.json (e.g. Node 22.22.3+ in the supported 22.x range). In the project folder: npm install, npm test, npm run dev. Open http://localhost:4200. For production run npm run build.

## Changes
- Monochrome hero, editorial intro, cyan micro-accents, animated feature showcase (audio/translation), roadmap, gallery, public shared styles, reduced-motion support, custom client-side 404.
- Sticky desktop hero with requestAnimationFrame scroll progress; fades product visual, then subsequent sections reveal once and stay visible. Smaller screens use normal flow. No animation dependencies.
- Concept hero image remains labeled as a concept, not a real screenshot. Calling, chat, broadcast and shared media are marked in development until verified.
- Add approved images to public/assets/app-screens/ then set paths in src/app/core/landing-screens.ts; replace the hero concept with an approved image when available. Gallery images preserve their colors and aspect ratio.
- No credentials, database operations, admin or backend changes. Prices, limits, official release links, legal details and feature availability still require owner approval.

## Verification
Existing npm test passed (11 public page checks and admin asset/host checks). Chromium static preview rendered the new home template's default state and CSS at widths 1440, 1024, 768, 390, 320; no document overflow. Tested computed dissolve opacity and reduced-motion behavior. Preview does not run Angular, so interactive Angular bindings, routing, actual scroll handler, and production build are unverified. npm run build blocked because ng is not installed in this environment.

## Merge
UI-only archive contains only the changed source files and this note. Back up the current project, review differences (especially app.routes.ts and app.component.ts), then merge the public changes. Preserve the newest admin/authentication/connection files and production configuration. Test before deploying.
