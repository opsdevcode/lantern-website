# Lantern

Public product site for Lantern, an OpsDevCode product.

Canonical hostname, after DNS authorization: https://lantern.opsdevco.de

Tagline: Intelligence beyond the code.

This repository is the site only. It does not contain model code, weights, training data, or private engineering names.

## Pages

- `/` homepage
- `/technology`
- `/use-cases`
- `/labs` fixture demonstration
- `/roadmap`
- `/research`
- `/integrations`
- `/early-access`
- `/faq`

Pretty URLs need host redirects from `/technology` to `/technology.html`, and the same pattern for the other pages.

## Local check

```bash
node --test tests/site.test.mjs
python3 -m http.server 4173
```

## Publication

DNS, TLS, and production deploy stay off until a separate founder authorization. See `HOSTING.md`.

Internal package names and model repositories stay with the Lantern engineering workstream. This site does not rename them.
