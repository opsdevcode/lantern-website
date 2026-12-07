# lantern.opsdevco.de — production deployment

Same pattern as [opdevcode-website](https://github.com/opsdevcode/opdevcode-website): **Netlify continuous deployment** from GitHub is the only supported production publisher. **GitHub Actions** runs quality checks only (`quality` workflow).

| Item | Value |
|------|--------|
| Repository | `opsdevcode/lantern-website` |
| Production branch | `main` |
| Netlify site | **lantern-opsdevco** (`e06fd825-64f0-4e67-ad3c-89fb2111f727`) |
| Custom domain | `lantern.opsdevco.de` |
| Build | `npm run build` (see `netlify.toml`) — writes `public/build-provenance.json` |
| Publish | `public/` |

## Netlify project settings

1. [Netlify → lantern-opsdevco → Build & deploy](https://app.netlify.com/sites/lantern-opsdevco/configuration/deploys)
2. **Repository:** `opsdevcode/lantern-website` (Netlify GitHub App on the `opsdevcode` org).
3. **Production branch:** `main`.
4. **Build command / publish directory:** leave blank to use `netlify.toml` (`command = "npm run build"`, `publish = "public"`).
5. **Active builds** enabled. Do not use **Netlify Drop** or manual folder uploads on this site.

If linking fails (*Host key verification failed*, *Unable to access repository*): disconnect and re-link the repo, or ask a Netlify team owner to grant the GitHub App access to `lantern-website`.

## Provenance

Netlify sets `COMMIT_REF` to the built commit. The build step must emit:

```json
{
  "commit": "<40-char lowercase git sha>",
  "built_at": "<ISO8601>",
  "source": "opsdevcode/lantern-website",
  "branch": "main",
  "publisher": "netlify-git"
}
```

`GET https://lantern.opsdevco.de/build-provenance.json` after production deploy — compare `commit` to `git rev-parse origin/main`.

## Verify after deploy

```bash
EXPECTED_COMMIT_SHA="$(git rev-parse origin/main)" node scripts/verify-production.mjs
npm run test:a11y:production
npm run screenshots:production -- screenshots/production-after
```

Deploy previews: `https://deploy-preview-<pr>--lantern-opsdevco.netlify.app/build-provenance.json` should list the PR head commit (`COMMIT_REF`).

## Rollback

In Netlify **Deploys**, publish an earlier **Git-backed** deploy for `main`. Do not re-upload static folders.

## Netlify badge and production Axe

Disable the injected Netlify promotional HUD so production Axe is not polluted by third-party UI:

```bash
netlify api updateSite --data '{"site_id":"e06fd825-64f0-4e67-ad3c-89fb2111f727","body":{"built_with_badge_enabled":false}}'
```

Or in the UI: **Site configuration → General → Site details → Disable Netlify badge**.

GitHub Actions does not publish production; only the `quality` workflow runs on pull requests and `main`.