> Historical documentation for the archived Stitch console. See [APK_ALIGNED_CONSOLE.md](APK_ALIGNED_CONSOLE.md) for the active implementation.

# UI integration verification — 20 November 2026

## Passed

- **64/64** source folders containing `code.html` were mapped to an internal route in `screen-manifest.ts`.
- All original screen structures are present under `public/assets/screens/`.
- Compiled Tailwind classes offline from the Stitch HTML sources; checked styles render in Chromium with 1440px viewport.
- Converted Material Symbols to inline SVG icon shapes, so icon text does not appear when Google font CDNs are unavailable.
- Verified the **self-contained offline HTML** loads the Stitch admin sign-in screen in headless Chromium.
- Verified **Enter demo workspace** opens Executive Overview.
- Verified the screen picker lists **64 screens** and filters to User Directory.
- Verified navigating to User Directory loads its Stitch design with screen title intact.
- Verified **Export CSV** triggers a top-level download request with sample CSV content (host message observed).
- Verified `more_vert` opens a sample-row action dialog.
- Verified no JavaScript exceptions surfaced in the exercised offline-preview workflow.
- Parsed Angular component TypeScript, manifest and API contracts with TypeScript transpileModule: **no syntax diagnostics**.

## Not verified / external work still required

- **Angular full `ng build` not run** because npm registry could not be resolved in the build environment. Installing dependencies and typechecking/building in the user's workstation is necessary.
- **64-route full E2E sweep not run**, though every source folder was validated and included.
- No backend connected and no real user authentication, billing/credits, translation API, notification delivery, CDN release, CMS publication, or remote session telemetry.
- Some external avatars/fonts depend on internet. The UI uses local inline SVG icons and local compiled Tailwind styles without remote font dependencies.
- Original Stitch statistics, payment totals, site URLs and infrastructure indicators are sample design content, not real verified production values.

## Suggested local post-install tests

1. `npm install && npm run build && npm run typecheck`.
2. Load `/admin/login`, enter demo, click every section in sidebar and several nested screens.
3. Search a table, sort a column, export sample CSV, save a local draft, refresh and reopen the same screen.
4. Verify protected production URLs and all real API actions remain **disabled** until server-side auth is implemented.
5. Run accessibility checks and viewport QA at 375px, 768px and desktop widths.
