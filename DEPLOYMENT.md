# lantern.opsdevco.de — production deployment

## Root cause (2025-12 production drift)

The Netlify site `e06fd825-64f0-4e67-ad3c-89fb2111f727` (hostname `lantern-opsdevco.netlify.app`, custom domain `lantern.opsdevco.de`) was **not** receiving builds from `opsdevcode/lantern-website` `main`.

Evidence:

- GitHub Actions on this repo only ran the **quality** workflow (`node --test`). No deploy workflow existed.
- Merged PRs #1 and #2 updated `main` (`5bcb453`, then `5217723`) but production continued to serve the pre-merge artifact (Roadmap nav, dark theme, `roadmap.html` 200).
- The live site showed Netlify **Drop / manual-site** chrome, consistent with a one-time upload or Drop deploy rather than continuous Git publishing.

**Intended source of truth:** `https://github.com/opsdevcode/lantern-website` branch **`main`**, publish directory **`public/`** (see `netlify.toml`).

## Reproducible deployment

### Option A — GitHub Actions (recommended)

Workflow: `.github/workflows/deploy-netlify.yml` on every push to `main`.

Repository secrets (Settings → Secrets and variables → Actions):

| Secret | Value |
|--------|--------|
| `NETLIFY_AUTH_TOKEN` | Personal access token from Netlify → User settings → Applications |
| `NETLIFY_SITE_ID` | `e06fd825-64f0-4e67-ad3c-89fb2111f727` |

After secrets are set, push to `main` or run **Deploy production** manually (`workflow_dispatch`). The workflow writes `public/build-provenance.json` (commit SHA) and deploys `public/` as the production publish.

Post-deploy verification (also run in CI):

```bash
node scripts/verify-production.mjs
```

### Option B — Netlify UI Git link

In Netlify: **Site configuration → Build & deploy → Continuous deployment → Link repository** → `opsdevcode/lantern-website`, branch `main`, publish directory `public`, build command `npm run build` (runs provenance script only).

Disable or avoid **Netlify Drop** uploads for this hostname so manual artifacts cannot overwrite Git builds.

## Provenance

`GET https://lantern.opsdevco.de/build-provenance.json` after a successful deploy should return:

```json
{"commit":"<40-char git sha>","built_at":"<ISO8601>"}
```

Compare `commit` to `git rev-parse origin/main`.

## Rollback

Redeploy a previous Git commit via Netlify **Deploys** (Git-connected) or re-run the GitHub Actions deploy workflow on an earlier SHA. Do not re-upload static folders by hand.