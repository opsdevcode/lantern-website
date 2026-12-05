# lantern.opsdevco.de — hosting plan (do not apply)

Status: review artifact. No DNS change. No TLS issuance. No production deploy.
Repository opsdevcode/lantern-website does not exist. Founder creates it before any host project.

## Canonical

- Public URL after authorization: https://lantern.opsdevco.de
- Static files in this directory. Not a redirect to https://opsdevco.de/products/lantern.
- Until the hostname is verified, the company site links to /products/lantern and Calendly only.
- jules.opsdevco.de was not found as a deployed site in this workspace. Do not create it.

## Host

- Same static host pattern as other OpsDevCode product sites.
- Publish this directory. Ignore HOSTING.md if the host would serve it.
- Pretty URLs: /technology -> /technology.html (same for use-cases, labs, roadmap, research, integrations, early-access, faq).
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
