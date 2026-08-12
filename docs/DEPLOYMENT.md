# Deployment and rollback

## Portable build contract

```bash
npm ci
NEXT_PUBLIC_SITE_URL=https://www.example.com npm run build
node --test tests
```

On Windows PowerShell:

```powershell
$env:NEXT_PUBLIC_SITE_URL = "https://www.example.com"
npm run build
node --test tests
```

Publish the contents of `out/` as the site root. No server process, database,
secret, authentication provider, or persistent storage is required.

For a project path rather than an origin root, set both variables:

```powershell
$env:NEXT_PUBLIC_SITE_URL = "https://owner.github.io/repository"
$env:NEXT_PUBLIC_BASE_PATH = "/repository"
npm run build
node --test tests
```

## GitHub Pages candidate

GitHub Pages is the preferred host because this project exports static files.
The proposed workflow is prepared in `.github/workflows/pages.yml`, but it must
not be pushed or enabled until the hosting gate is approved. It builds the
project-path URL, validates it, and deploys `out/` as the Pages artifact.

## Alternative hosts

Cloudflare Pages and Vercel can both publish the same static export. Use
`npm run build` as the build command and `out` as the output directory. Avoid
enabling provider-specific server functions because the site does not need
them.

## Release validation

For every preview or production release, record:

- source commit SHA;
- Node and npm versions;
- clean-install, lint, test, and build results;
- deployed URL and timestamp;
- anonymous HTTP status for `/`, the Work route, CV, robots, and sitemap;
- desktop and mobile visual evidence;
- keyboard, focus, heading, alt-text, contrast, and horizontal-overflow checks;
- external-link results.

## Rollback

1. Identify the last validated commit and deployment artifact.
2. Redeploy that immutable commit or select the host's previous successful
   deployment.
3. If DNS was changed, restore the documented previous DNS records and TTL.
4. Re-run the anonymous route checks.
5. Keep the legacy OpenAI Sites deployment unchanged until independent
   production has passed all release checks.

Rollback is deployment-specific, but the source of truth is always a signed-off
Git commit plus its validation record—not an unversioned hosting dashboard.
