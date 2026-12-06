# Dual-surface adoption plan (post–final prototype approval)

## Approved creative foundation

Hybrid **Direction B + A**: engineering split hero + interactive bench, A-style discovery and philosophy sections. Dual-surface language unchanged (no new design system version).

## Do not deploy until

Founder signs final screenshots + overlap/a11y report. No GTM milestone until family rollout is complete.

## Company (`opdevcode-website`)

- Branch: `feat/dual-surface-final-preview` — static mirror under `public/dual-surface-preview/` for founder deploy preview only.
- Production merge: replace `src/app/page.tsx` hero + discovery sections; preserve metadata from `lib/platform.ts` headlines exactly; keep routes, analytics IDs, Calendly/evaluate paths.
- Independent Netlify deploy unchanged.

## Repave (`repave`)

- Branch: `feat/dual-surface-final-preview` — static preview + adoption notes in `docs/public-dual-surface-adoption.md`.
- Production: integrate into `repave-public.css` + marketing template; preserve `REPAVE_SERVICE_MODE` paths; do not conflate with mixed #1565 visual PR — split or supersede after approval.

## Lantern (`lantern-website`)

- Branch: `feat/dual-surface-final-preview` — static preview mirror.
- Merge narrow **#4** hero SVG independently of visual rollout.

## Deferred (plan only)

Overpass, Toll, Dispatch, Mint: apply same dual-surface patterns after company/Repave/Lantern production verification. No prototype work in this gate.

## Verification before each merge

Axe, overlap-check, responsive-layout-check, `verify-prototype.mjs`, product CI, visual regression on deploy preview.