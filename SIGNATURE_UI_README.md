# WAVE Signature — final reference-led public website UI

This package extends WAVE_Monochrome_Landing_UI and keeps the original admin-renovated ZIP's admin console, site configuration, API contract and deployment files byte-for-byte unchanged. It does not include the separately prepared live Supabase admin integration. Use the UI-only patch for that branch.

## Run (Windows CMD)
Install a Node version supported by package.json, then open CMD in the project folder:

```
npm install
npm test
npm run build
npm run dev
```
Open http://localhost:4200. `npm run build` is required before deploying. Existing release links, contact information, pricing configuration and backend remain as supplied; they are not fabricated or activated by this UI update.

## Visual changes
- Responsive hero based on the supplied approved reference: live HTML heading/buttons, CSS phone frames, original Home and Translate WebP screens, generated SVG waveform and a small stage-rock crop of the supplied reference. Not a flattened page image or pixel-exact 3D reproduction.
- Black/white/charcoal theme with sparing cyan accents, matching navigation, section cards, pricing, FAQ, support, legal, and download pages.
- Real Audio Share and Translation preview switch, Calling / Music / Video feature panels, six-screen gallery, supplied app icon in footer, About, CTA and favicon.
- Hero scroll-linked dissolve and one-time reveal animations, reduced-motion support, responsive layouts and existing FAQ/navigation logic.
- Images are copied byte-for-byte; no retouching or recoloring. Before public deployment obtain approval to publish these development screenshots: they contain visible sample names, a phone number, room identifiers, media names and a video error state. Replace them with approved anonymized clean screenshots and approved media if needed. File paths in public/assets/app-screens are stable.
- Offline claim is limited to local audio sharing; cloud translation requires connectivity. Call, chat and broadcast features are described as development previews. No new release, pricing or performance claims.

## Verification
`npm test` passed for all 11 existing public page templates and the old admin host. Chromium static render checks used the actual CSS and assets with Angular initial-state markup approximated: 320,375,390,620,768,900,1024,1440,1920 widths; no document overflow on home and no broken images. Remaining public static templates except Product checked at 390px; Product has Angular-bound tabs and was source checked. Preview images are static-render previews, not a running Angular build. Angular compilation blocked because ng and dependencies are not installed and available Node 22.16.0 is below the declared engine minimum. Live interactions, production build and deployment still require local validation. No backend or database test was performed in this UI branch.
