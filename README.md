# WAVE — Complete website + APK-aligned admin console

The public Angular website is unchanged. The active admin interface has been replaced with a responsive WAVE Operations Console based on the supplied `WAVE_6.3.7+21_Calling_Ringtone_Debug.apk`.

## Quick start (Windows)

Extract the complete project. Use the Node version specified in `package.json` (e.g. Node 22.22.3+ within the 22.x series). Run:

```cmd
npm install
npm start
```

- Website: http://localhost:4200/
- Admin console: http://localhost:4200/admin
- Click **Enter demo console**. No password or real credentials required.
- Offline preview without installing Angular: open `admin-preview/index.html` after extracting the ZIP.
- Build: `npm run build`; output: `dist/wave/browser`.
- Static checks: `npm test`; type check: `npm run typecheck`.

## Renovated admin

13 modules: Overview, WAVE Calling, Live translation, Audio sharing, Sessions & rooms, Music & video, User accounts, Devices & connectivity, Billing & wallet, App releases, Service health, Support & feedback, Console settings. The shared console files are in `public/assets/wave-console/`; the Angular iframe host is in `src/app/admin/admin-console.component.ts`. The console is dependency-free, uses app artwork extracted from the supplied APK, and is available offline as well as within the existing Angular website.

The original 64 Stitch screens are preserved in `docs/admin/legacy/original-admin-screens.zip` instead of being exposed as active website assets. Old admin paths map to relevant replacement modules where recognized. Old admin documentation is historical; use `docs/admin/APK_ALIGNED_CONSOLE.md` for this version.

**Demo only:** Synthetic records and metrics are clearly identified. The supplied APK establishes feature presence, not real usage, service health, release signing, payment providers or live API access. No private calls or messages are exposed. No real sign-in or privileged operations are implemented. The demo gate is only a browser UX gate; production requires server-side authentication, role checks and authorized APIs. The Angular build and typecheck could not be executed in the preparation environment because npm dependencies were unavailable and registry DNS was blocked. See the testing notes for the completed standalone browser tests.

Existing hosting configurations and public pages remain unchanged.

## Original public website documentation

# Wave — Official Website (Angular)

**Angular 22.3 + TypeScript 6 + standalone components + Angular Router + signals.**

This is a page-for-page conversion of the **provided original Wave website**. The black-and-white cinematic design, selected two-phone hero visual, global CSS, icons and all 11 legacy HTML page contents are preserved as routed Angular page templates.

## Prerequisites
- Node.js **22.22.3+** or **24.15.0+** or compatible 26.x (per official Angular 22 requirements).
- npm and network access for the first install.

## Run in Windows (simplest)
Double-click `RUN_WINDOWS.bat`, or run:

```powershell
npm install
npm start
```

Go to `http://localhost:4200`.

## Production build

```powershell
npm run build
```

Build output: `dist/wave/browser/` (copy to static hosting with an SPA fallback to `/index.html`). Netlify and Vercel sample configuration are included; inspect deployment settings before publishing.

## Structure
- `src/app/pages/` — Home, Product, How It Works, Use Cases, Pricing, About, Download, Support, Privacy & Terms, Privacy, Terms
- `src/app/layout/` — shared Angular header and footer
- `src/app/shared/` — reveal and FAQ directives, keyboard tab navigation
- `src/app/app.routes.ts` — lazy-loaded Angular routes
- `src/app/core/site.config.ts` — **edit this file to provide verified official links and product data**
- `src/app/core/faq-data.ts` — search index of existing FAQs
- `src/styles.css` — faithful original website styling
- `public/assets/` — hero/product visual, favicon and social preview

## Current behavior
- Working SPA navigation with lazy-loaded page components and scroll restoration.
- Accessible mobile navbar with responsive layout.
- Product and Use Case tabs with keyboard navigation.
- Method-first / role-second session flow explainer, Angular signals.
- Pricing payer preview using signals.
- FAQ toggles, search and category filtering.
- Android APK and Play Store links stay disabled until URLs are added to `site.config.ts`.
- Angular manages per-page document title, description, OG description and draft legal noindex tags.

## Important publication status
The website is an **Angular frontend**, not the WAVE app backend or a live application. The current app screens are conceptual and the logo mark is temporary, pending your approved exact logo image. Price amounts, release download links, business details, legal approval and support integration are still unconfigured. No payment processor, authentication backend, APK binary or public deployment is included.

**Environment limitation:** This build environment has no access to the npm registry, so `npm install` / a real Angular compilation could not be completed here. `npm test` checks source structure without installing libraries, and the page templates have been additionally inspected. On a machine with internet access and a supported Node version, run `npm install` followed by `npm run build` to complete the Angular compilation check.

## Files to provide to finish launch
See `LAUNCH_INPUTS_CHECKLIST.md` and `LAUNCH_INPUTS.json` — fill only the items you already know. Don't upload credentials, tokens, private payment keys or personal IDs.

## Hotfix: Angular CSS asset resolution (2026-11-20)

- Fixed hero image CSS URL to `/assets/hero-phones.webp` for files provided from `public/assets`.
- Removed unused standalone directive imports (NG8113 warnings) without changing templates or behavior.
- Normalized in-template image references to root-relative `/assets/` paths.
- Added asset/import checks to `npm test`.

Run `npm install` if this is a fresh extraction, then `npm start`. For a production build, use `npm run build`. Extract this hotfix as a **new folder** to avoid leaving stale files from the earlier archive.

## Sidebar and scrollbar update

All 63 dashboard screens now use the same 15-module primary sidebar, based on the Executive Overview design. The sign-in screen remains separate. Only the current module highlight changes between modules. Expand **Module pages** underneath the main navigation for individual screens, or use **All 64 screens** in the preview bar. Sidebar scroll position is retained where browser session storage is available.

- Edit the sidebar source in `tools/admin-sidebar.template.html` and regenerate the Angular screen copies with `node tools/sync-admin-sidebar.mjs`.
- Shared dashboard styles and scrollbar rules: `public/assets/stitch.css`.
- Public website scrollbar: `src/styles.css`.
- Admin preview chrome scrollbar: `src/app/admin/admin.css`.
- The included offline preview copies have also been refreshed. If changing the sidebar again, refresh those copies separately.
- The admin Wave logo uses a bundled waveform rather than the broken remote logo. No backend or authentication changes were made.
