> Historical documentation for the archived Stitch console. See [APK_ALIGNED_CONSOLE.md](APK_ALIGNED_CONSOLE.md) for the active implementation.

# Wave by ZAEROX — Stitch Admin Console Integration

A **64-screen Angular administration UI integration**, using the exact visual layouts exported from Google Stitch (`stitch_wave_admin_console.zip`). Includes the original HTML/CSS layout and routes, a connected screen navigator, and an independent browser preview.

> **DEMO / FRONTEND INTEGRATION — NOT PRODUCTION AUTHORIZED**
> All users, financial figures, billing records, device metrics, releases, API health, telemetry, security and incident claims in the Stitch mockups are **fabricated sample display data**. The package does not connect to a user database, live payment provider, translation API, live mesh sessions, authentication service, or Google Play. No production operation is performed. The visual sign-in does **not** authenticate anyone. Do not host `/admin` as a publicly accessible production site before adding server-enforced authentication and permissions.

## Included

- All **64** Stitch HTML designs, converted to local compiled Tailwind CSS (no CDN Tailwind needed).
- **16 navigation sections** (15 dashboard domains plus an access screen).
- **Angular 21 SPA shell** with deep links at `/admin/<screen-slug>` and a login/demo gateway at `/admin/login`.
- Screen picker, searchable modules, sidebar navigation, history/back, keyboard shortcut Ctrl+K, toast notices, and demo sign-out.
- Working **client-side search**, sortable HTML table headers, export of **visible sample rows** to UTF-8 CSV, copy row content, native controls, select elements, and **locally saved form drafts** (where fields are named or have IDs).
- Guardrails for mutation buttons: refunds, app publishing, account restriction, API deployments, email sends, and similar operations show an **explicit not-connected notice**, not a fake success.
- Independent zero-dependency **preview** runner for visual testing before installing Angular dependencies.
- Example typed backend contracts (`src/app/admin-api.contract.ts`) and a production integration guide.

## Run the independent preview first (works without Node)

You can **double-click `preview/index.html`** in most desktop browsers; the page manifest is bundled locally. For the most reliable experience, run a local static server from the project root:

```bash
python3 -m http.server 4173 --directory preview
```

Visit **http://localhost:4173/** and choose **Enter demo workspace** on the Stitch sign-in screen. Use the top-right screen picker to open any of the 64 screens. You can also press **Ctrl+K**. On Windows PowerShell, use `py -m http.server 4173 --directory preview` or `python -m http.server ...`.

## Run Angular

Requires Node 22+, npm, and internet access to install Angular packages on first use:

```bash
npm install
npm start
```

Then visit **http://localhost:4200/admin/login** and select **Enter demo workspace**. The Angular SPA serves original Stitch screens from `public/assets/screens/` inside a route-aware frame. This preserves the original static designs rather than recreating them from generic components.

```bash
npm run build
npm run typecheck
```

### URL structure and merging with existing landing website

- Public landing page: `/` — **placeholder only** in this isolated project; do not replace the approved Wave landing-page UI.
- Admin sign-in preview: `/admin/login`
- Example screen: `/admin/user_directory_user_management`
- All screens: `docs/SCREEN_INVENTORY.md`.

For integration with the actual landing-page repository, keep its public route/components and mount the admin console at `/admin`, or deploy a separately protected admin app at a dedicated admin subdomain. **Do not expose it as an unguarded static route in production.** A CDN/server fallback to Angular `index.html` is required for direct deep-link refresh.

## Architecture

```text
src/app/admin-console.component.ts  Angular router-like host, demo gateway, screen search
src/app/screen-manifest.ts        64 validated screen IDs, names and domains
src/app/admin-api.contract.ts    Future backend types (not implemented)
public/assets/screens/*.html     Stitch layout HTML with scripts sanitized
public/assets/stitch.css         Local compiled Tailwind CSS + Stitch theme tokens
public/assets/bridge.js         Interaction adapter and simulated-action guardrails
preview/index.html               Static zero-dependency preview
preview/preview.js               Preview navigation host
preview/assets/                  Copy of Stitch runtime assets for offline file serving
docs/SCREEN_INVENTORY.md         All screen routes
docs/PRODUCTION_CHECKLIST.md     Backend/API/security and launch requirements
```

The original Stitch demo scripts were intentionally **removed** where they simulated successful production actions (e.g. fake authentication, deploy success, bank clearing, refunds). The Stitch visual HTML and its CSS structure are retained. A custom local bridge safely replaces navigation and common UI interactions.

## Known limitations

- Angular dependency installation and `ng build` require the npm registry. The build environment used to assemble this package could not resolve npm registry addresses, so **an Angular production build is not certified**. The independent preview can be verified without npm.
- Some Stitch avatars/images and Google fonts are externally hosted; those may not appear without internet. Tailwind styles are compiled locally; normal system font fallbacks apply.
- Some advanced controls remain visual-only; labels/actions explicitly say so. All metrics and financial data are examples; no claims about actual Wave uptime, revenue, or reach are warranted.
- Direct device/session monitoring requires opt-in telemetry, online communication, consent and backend ingestion; Wave's Wi-Fi/hotspot/Bluetooth local audio sharing cannot be remotely assumed or managed.
- Some Stitch screens portray **LankaPay mandates**, **Okta SSO**, **regional edge nodes**, **multi-tenant features**, **cryptographic invoices**, and **rollout engines**. These are design concepts, not verified existing integrations or approved production requirements.

## License and attribution

UI screens were supplied by the project owner as their Stitch export. This integration does not include a Wave production backend, original Android app, or proprietary keys. Replace any external images/avatars with licensed/approved assets before deployment.
