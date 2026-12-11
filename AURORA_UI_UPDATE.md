# WAVE — Aurora UI Edition

Base: WAVE_Reference_Slow_Dissolve.zip. This is a public website update, not an APK or backend release. Use this full package for the current landing-page branch. If you have connected a newer admin dashboard in a separate branch, use the UI-only patch and review conflicts rather than replacing your entire project.

## Run locally
Use a Node.js version compatible with package.json (22.22.3+ within 22.x, or the specified newer supported lines). In the extracted project directory:

```cmd
npm install
npm test
npm run dev
```

Open http://localhost:4200. Before deployment, run `npm run build` and `npm run typecheck`.

## Recorded changes (35)

| # | Scope | Source implementation |
|---|---|---|
| 01 | Home experience | Cyan words and four pill hover colors |
| 02 | Home core features | Uniform Audio Share / Translation frames |
| 03 | Home media cards | Matching Calling, Music, Video phones |
| 04 | Home connectivity | Cyan connected heading |
| 05 | Home use cases | Aligned card icons, headings, descriptions |
| 06 | Home gallery | Uniform six-screen dimensions and caption alignment |
| 07 | Home CTA | Full-bleed arc and icon treatment |
| 08 | Navbar | Route-aware active state and animated hover underline, mobile links |
| 09 | Product showcase | Dedicated label space above each phone |
| 10 | Product hero | CSS cyan arc design and headline treatment |
| 11 | Product media | Consistent phone/card sizes |
| 12 | Product CTA | Rounded cyan arc treatment |
| 13 | How It Works hero | Shared arc hero and cyan heading punctuation |
| 14 | Connection selector | Dark button groups, selected indicator, existing signals |
| 15 | Host journey | Five cyan step markers and reference artwork crop |
| 16 | Receiver journey | Four white markers and reference artwork crop with illustrative connection badge |
| 17 | How It Works CTA | Rounded arc treatment |
| 18 | Use Cases hero | Shared hero, cyan punctuation |
| 19 | Scenario showcase | Interactive tabs retained, glowing icon rings and consistent card styling |
| 20 | Use Cases CTA | Rounded arc treatment |
| 21 | Pricing hero | Centered arc hero, cyan punctuation |
| 22 | Pricing cards | Cyan Free/Credits, aligned lists and buttons |
| 23 | Payer selector | Dark selector, white active state, cyan notice |
| 24 | Pricing CTA | Rounded arc treatment |
| 25 | About hero/story | Arc hero, glowing logo artwork |
| 26 | Identity | Cyan ZAEROX and bordered identity panel |
| 27 | About CTA | Cyan outline, shared arcs |
| 28 | Download hero/showcase | Arc hero, framed home screenshot |
| 29 | Download CTA/footer | Shared CTA; cyan footer branding, link hover, broadcast tagline |
| 30 | Help Center | Arc hero, cyan search, clickable category cards linked to FAQ filters |
| 31 | Legal overview | Arc hero and cyan document styling |
| 32 | Document cards | Cyan icons and borders, publication notice |
| 33 | Legal sidebar | High contrast, cyan hover and smooth anchor navigation |
| 34 | Privacy Policy | Draft notice, scroll-aware sticky navigation and readable text |
| 35 | Terms of Service | Matching legal layout and separators |

Other public content retains its underlying functionality, with shared cards, focus states, FAQ styling, tables, responsive spacing and 404 styling. The original home scroll-driven slow dissolve implementation is unchanged. Interior arcs use subtle CSS glow animation; existing scroll reveal directives remain. Reduced-motion preferences are respected. References were interpreted as actual HTML/CSS components rather than full-page screenshot backgrounds, except cropped decorative journey artwork and existing hero artwork. For short Calling/Translation screenshots, derivative versions extend blank background areas to match the 920x2048 proportions; original files are unchanged. These are visual mockups, not live app sessions. The original provided screens contain sample personal details and a playback error; replace them with approved demo screenshots before public publication.

## Verification
- `npm test`: passed existing route/source/console asset checks.
- Static Chromium layout approximations of Angular templates using actual project CSS/assets: checked all 12 public pages at widths 320, 390, 768, 1024, 1440 and 1920; final pass had no document-level horizontal overflow. All six gallery screen sizes match; all three media images match; both Product showcase frames match. Home use-case heading alignment checked.
- Static previews do not prove Angular runtime behavior. Actual `npm run build` blocked by `ng: not found`; installed Node here is 22.16.0, below the project's declared minimum, and Angular dependencies are unavailable. Run full build/typecheck and click through tabs, method/role choices, payer switches, FAQ filters, route active states and legal scroll navigation locally. No backend connection or deploy was attempted.
- Admin console, API configuration, deployment settings, route metadata and previous home hero animation TypeScript were retained from the base. The available full base has the legacy admin console, not the separately prepared live integration. Apply UI-only patch to a compatible branch after reviewing conflicts.
- Pricing, release links, support contact and draft legal notices remain pending approved information. No fabricated packages, legal sign-off or live service claims were added.
