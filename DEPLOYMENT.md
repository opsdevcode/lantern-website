# lantern.opsdevco.de — production deployment

## Root cause (2025-12 production drift)

The Netlify site `e06fd825-64f0-4e67-ad3c-89fb2111f727` (hostname `lantern-opsdevco.netlify.app`, custom domain `lantern.opsdevco.de`) was **not** receiving builds from `opsdevcode/lantern-website` `main`.

Evidence:

- GitHub Actions on this repo only ran the **quality** workflow (`node --test`). No deploy workflow existed.
- Merged PRs #1 and #2 updated `main` (`5bcb453`, then `5217723`) but production continued to serve the pre-merge artifact (Roadmap nav, dark theme, `roadmap.html` 200).
- The live site showed Netlify **Drop / manual-site** chrome, consistent with a one-time upload or Drop deploy rather than continuous Git publishing.

**Intended source of truth:** `https://github.com/opsdevcode/lantern-website` branch **`main`**, publish directory **`public/`** (see `netlify.toml`).

## Reproducible deployment

### Primary — Netlify Git link (same pattern as opsdevco.de)

No GitHub Actions secrets are required. Netlify pulls `main` using the **Netlify GitHub App** on the `opsdevcode` org (already installed).

Site: **lantern-opsdevco** (`e06fd825-64f0-4e67-ad3c-89fb2111f727`).

The site may already list `opsdevcode/lantern-website` under continuous deployment while **production is still a manual/Drop deploy**. If a Git build fails with *Host key verification failed* or *Unable to access repository*, the link is stale — reconnect it:

1. [Netlify → lantern-opsdevco](https://app.netlify.com/sites/lantern-opsdevco/configuration/deploys) → **Project configuration** → **Build & deploy** → **Continuous deployment**.
2. Under **Repository**, choose **Manage repository** → **Disconnect**, then **Link repository** → **GitHub** → `opsdevcode/lantern-website`.
3. **Production branch:** `main`. **Build command:** leave empty so `netlify.toml` runs `npm run build`, or set `npm run build` explicitly. **Publish directory:** `public`.
4. Confirm **Build status** is **Active builds** (not stopped).
5. **Deploys** → **Trigger deploy** → **Clear cache and deploy site**.

After a successful Git deploy, production should match `main` (paper theme, no Roadmap in nav; `/roadmap` 404 per `netlify.toml`). Do not use **Netlify Drop** or drag-and-drop uploads on this site — manual deploys pin the old dark artifact and hide Git drift.

Verify (local or after deploy):

```bash
EXPECTED_COMMIT_SHA="$(git rev-parse origin/main)" node scripts/verify-production.mjs
npm run test:a11y:production
```

CI passes the workflow’s exact `github.sha` as `EXPECTED_COMMIT_SHA` and fails if live `build-provenance.json` does not match.

### Production publisher — GitHub Actions

Workflow: `.github/workflows/deploy-netlify.yml` (push to `main` or `workflow_dispatch` **on `main` only**).

Repository secrets: `NETLIFY_AUTH_TOKEN`, `NETLIFY_SITE_ID` = `e06fd825-64f0-4e67-ad3c-89fb2111f727`.

Netlify action pin: `nwtgck/actions-netlify@4cbaf4c08f1a7bfa537d6113472ef4424e4eb654` (v3.0).

## Provenance

`GET https://lantern.opsdevco.de/build-provenance.json` after a successful deploy should return:

```json
{"commit":"<40-char git sha>","built_at":"<ISO8601>"}
```

Compare `commit` to `git rev-parse origin/main`.

## Rollback

Redeploy a previous Git commit via Netlify **Deploys** (Git-connected) or re-run the GitHub Actions deploy workflow on an earlier SHA. Do not re-upload static folders by hand.