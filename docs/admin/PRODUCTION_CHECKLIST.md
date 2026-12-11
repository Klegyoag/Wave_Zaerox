> Historical documentation for the archived Stitch console. See [APK_ALIGNED_CONSOLE.md](APK_ALIGNED_CONSOLE.md) for the active implementation.

# Wave Admin — Production Integration Checklist

This is a **gap list**, not a claim of completed backend work.

## 1. Identity & authorization

- [ ] Connect supported OIDC identity service (optionally MFA, passkeys) and enforce **server-side authorization** for every admin API.
- [ ] Define roles/permission matrix; approve who can view users, act on payments, manage translation provider keys, publish releases, manage CMS, or audit logs.
- [ ] Short sessions, secure HttpOnly cookies (SameSite + CSRF measures if using cookies), revocation, rate limiting, login audit events.
- [ ] Remove browser sessionStorage demo gate from production; do not trust iframe postMessage for permissions.
- [ ] Server-hosted `/admin` routes protected at edge/server as appropriate, rather than merely hiding the UI.

## 2. Data model & backend APIs

- [ ] Admin actors, customers, devices (minimal identifiers), entitlements, sessions (only permitted metadata), service usage, payments, credit ledgers, release metadata, incidents, notifications, website content, audit logs.
- [ ] Paginated, filterable and authorized list endpoints; require server-side validation for all user input and mutation operations.
- [ ] Design consent/retention/deletion policy for stored telemetry and user data; ensure the offline audio core still works with no internet.

## 3. Finance & translation billing

- [ ] Decide and contract a payment gateway approved for Sri Lanka and the channels in which the app is distributed.
- [ ] Model processed translation seconds per language, credit charging and idempotent top-ups; never charge by entire session duration when nothing is processed.
- [ ] Support Host-Paid and Participant Cost-Sharing with verifiable balances and usage; credit exhaustion pauses paid translation **without killing the local session**.
- [ ] Payment gateway callbacks verified server-side with signatures/idempotency/reconciliation; refund only via authorized gateway operation.
- [ ] Separate LKR customer pricing from external API provider unit costs and taxes.
- [ ] LankaPay bank mandates, direct debit, tax invoice signing and statutory compliance must be verified before presenting any as active services.

## 4. Translation operations

- [ ] Document supported languages (minimum Tamil ↔ English planning), provider support, fallbacks, quotas, rate limits, latency and quality measurements from real tests.
- [ ] Keep provider credentials in a secure backend vault, never Angular/browser app.
- [ ] Collect monitoring metrics with consent and safe redaction; do not put translated conversation contents into analytics by default.

## 5. Release and download management

- [ ] Backed by actual artifact registry with SHA-256 checksums, signed build provenance, staged releases, and approval before publish.
- [ ] Direct APK links and Google Play track flows remain distinct, obey store/payment policies, and never deploy from a UI-only click.
- [ ] CMS drafts/versions/publishing pipeline and cache invalidation require backend and role checks.

## 6. Reliability, privacy, security and test readiness

- [ ] Observability with real service health signals, alerts and incident response handoff; do not show fabricated uptime as live.
- [ ] RLS/tenant scoping if multi-tenancy is actually a business requirement; otherwise do not build unnecessary isolation UX.
- [ ] Accessibility: all interactive controls keyboard-accessible, labels, meaningful errors, responsive tables, contrast and focus management.
- [ ] Unit/E2E tests for Angular routing, authentication and authorization, CSV escaping and filters, critical finance flows, server-side audit trails.
- [ ] Threat model for SSRF, XSS, CSRF, IDOR, clickjacking, cross-origin iframe messaging, webhook spoofing and payment replay.
- [ ] Design a deliberate UI migration from independent Stitch HTML frames to Angular components as modules gain real backend capabilities.

## Developer note

The demo screen navigation uses a `postMessage` bridge. It only navigates between **hardcoded allowlisted** 64 view IDs and must never be used as an admin action API or trusted authentication signal in production.
