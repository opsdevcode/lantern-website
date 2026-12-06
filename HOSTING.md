# lantern.opsdevco.de — hosting plan (do not apply)

Status: source is in opsdevcode/lantern-website. No DNS change. No TLS issuance. No production deploy until a separate authorization.

## Canonical

- Public URL after authorization: https://lantern.opsdevco.de
- Static files in this directory. Not a redirect to https://opsdevco.de/products/lantern.
- Until the hostname is verified, the company site links to /products/lantern and Calendly only.
- jules.opsdevco.de was not found as a deployed site in this workspace. Do not create it.

## Host

- Same static host pattern as other OpsDevCode product sites.
- Publish this directory. Ignore HOSTING.md if the host would serve it.
- Pretty URLs: /technology -> /technology.html (same for use-cases, labs, research, integrations, early-access, faq). /roadmap and /roadmap.html return 404.
- Security headers: nosniff, frame-ancestors 'none', referrer-policy strict-origin-when-cross-origin.
- No new analytics collector. Reuse the company property only after the founder names the existing ID. Do not add a second snippet.

## DNS and TLS (authorization required)

1. Create the host project. Record the assigned target hostname.
2. CNAME lantern.opsdevco.de to that target. Do not replace other product CNAMEs.
3. Issue the certificate for lantern.opsdevco.de only.
4. Verify HTTPS, title "Lantern — Intelligence beyond the code", and every nav URL before any announcement.

## Rollback

- Roll the host deploy back to the previous deploy ID.
- Remove the custom domain before removing the CNAME if the name must go offline.
- Do not point lantern at opsdevco.de as a silent redirect.

## Powered by Netlify badge (accessibility)

Netlify injects `/.netlify/scripts/hud` on production (Free plan). The `#nl-badge-frame` fails WCAG color-contrast in production Axe.

Supported remediation (preferred over CSP tricks):

1. Netlify UI → Project configuration → General → **Powered by Netlify badge** → Off (requires plan that allows disabling; see https://docs.netlify.com/manage/projects/powered-by-netlify-badge/ ).
2. Redeploy is not required; change applies on next request.

Umami (`analytics.opsdevco.de`) stays enabled; do not disable analytics for badge removal.
