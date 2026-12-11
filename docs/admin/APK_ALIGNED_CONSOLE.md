# WAVE Operations Console — implementation and validation

## Source basis
The APK ZIP contained Flutter debug kernel data and original WAVE image assets. Static inspection of package paths and app strings identified the following modules. The APK was not installed or executed; no private credentials were copied into the console.

| APK module evidence | Console module |
|---|---|
| `features/wave_call/wave_call_pages.dart`, `wave_call_api.dart`, `wave_call_incoming_monitor.dart`, `wave_call_translated_media.dart` | WAVE Calling, incoming-call and ringtone QA |
| `features/translation/`, `features/translation_chat/`, `features/translation_broadcast/` | Live translation, chat, broadcast rooms |
| `features/audio/presentation/audio_dashboard_screen.dart`, `audio_live_screens.dart`, `theater_setup_screen.dart` | Audio sharing and theater |
| `features/session_flow/`, `features/sessions/` | Sessions and rooms |
| `features/media/presentation/wave_music_presentation.dart`, `wave_video_presentation.dart` | Music and video |
| `features/auth/data/repositories/supabase_auth_repository.dart` | Account management and auth readiness |
| Native and session references to Wi-Fi, Bluetooth and hotspot | Devices and connectivity |
| `features/billing/presentation/billing_screens.dart`, wallet/credit strings | Billing and wallet |
| `features/settings/presentation/settings_screen.dart`, `display_customization_screen.dart` | Console preferences (local only) |
| Supplied APK filename | Build 6.3.7+21, debug, Android; no signing/production status verified |

Original six PNG assets came from `assets/flutter_assets/assets/images/`. Support, health, audit readiness and release management are proposed administrative functions, not claims that the mobile app has an existing admin API. Example numbers, records, language routes and checks are synthetic. No real payment provider is assumed.

## Interaction and scope
The console supports 13 modules, sample date-range changes, record searches, status filters, record detail dialogs, filtered CSV payloads, module search (Ctrl+K), mobile navigation, demo entry/exit, and local theme preferences. It runs without external fonts, frameworks, or APIs. The public Angular website and hosting configuration are unchanged. Legacy 64 mock pages are archived rather than actively served. The legacy URL mapper recognizes group suffixes; unmatched old routes default to overview.

## Tests completed
- `npm test`: 11 public pages and required console files/host passed.
- `node --check public/assets/wave-console/console.js`: passed.
- Chromium isolated DOM rendering (actual script/CSS and embedded assets): all 13 modules, sample date-range changes, record search/filter, detail dialog/Escape, CSV payload capture, Ctrl+K module search, theme/reset with test storage, demo exit, 390px mobile navigation and no horizontal page overflow; no JavaScript errors.
- Desktop overview and calling, plus mobile overview screenshots generated from the isolated DOM rendering.

## Not verified
- Actual hosted/file URL navigation and downloads were blocked by the browser environment; CSV contents were verified with a test capture instead. Real browser storage persistence was not verified; the theme test used a mock store.
- Angular build/typecheck not run: no Angular dependencies cached and npm registry DNS unavailable. Install dependencies with the existing supported Node version and run `npm run build` locally.
- APK not executed; real mobile behavior, API schemas, permissions, live connectivity, real authentication, wallet transactions and release signing not verified.

## Production next steps
Implement server-side admin authentication and role-based access; enforce authorization on every API and avoid storing private audio/message content; connect approved telemetry endpoints, error reporting, and billing/release APIs only after schema review. Remove synthetic fixtures when integrating real data. The demo console is not a production security boundary.
