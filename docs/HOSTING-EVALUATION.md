# Independent hosting evaluation

Evaluation date: 12 August 2026

The portfolio is a static export with no backend, database, authentication or
runtime secrets. The comparison therefore favours the smallest independently
reproducible hosting surface.

| Provider | Compatibility | Cost for this use | Control and portability | Rollback and evidence | Assessment |
| --- | --- | --- | --- | --- | --- |
| GitHub Pages | Native fit for the generated static files; custom Actions workflow supported | Included for public repositories | Repository, CI and hosting remain visibly connected; output is still portable to any static host | Every deployment is tied to a commit and Actions run; rollback is a Git revert or redeployment of a known commit | **Recommended for preview and initial production** |
| Cloudflare Pages | Native static hosting with Git integration or direct upload | Free-plan limits are far above this site's needs | Strong CDN and immediate deployment rollback, but adds a separate provider account and project | Deployment history and instant rollback are strong | Best fallback if Pages routing or future traffic requirements materially change |
| Vercel | Strong Next.js support, although its runtime features are unnecessary here | Hobby is free for personal, non-commercial use; usage limits apply | Excellent previews, but introduces more platform surface than this static site needs | Instant rollback is available, with Hobby limited to the immediately previous production deployment | Capable but lower expected value for the current architecture |

## Recommendation

Use the public GitHub repository as the canonical source and GitHub Pages as
the first independent preview. This minimizes provider dependencies and keeps
source, validation and deployment provenance together. The generated `out/`
artifact remains host-neutral, so migration to Cloudflare Pages or another
static host does not require rewriting the application.

## Prepared preview

- Proposed URL: `https://adornelles.github.io/andre-dornelles-research-website/`
- Build-time base path: `/andre-dornelles-research-website`
- Workflow prepared locally: `.github/workflows/pages.yml`
- Workflow action: clean install, lint, full build and tests, then upload and deploy `out/`
- Current state: not pushed and GitHub Pages not enabled; no preview exists yet

## Gate boundary

Enabling GitHub Pages changes remote repository settings and publishing the
workflow creates a public deployment. Both actions require Gate 4 approval.

Primary documentation reviewed:

- GitHub Pages static hosting and project sites: https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- GitHub Pages custom workflows: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
- Cloudflare Pages overview and limits: https://developers.cloudflare.com/pages/ and https://developers.cloudflare.com/pages/platform/limits/
- Vercel plans and rollback: https://vercel.com/docs/plans and https://vercel.com/docs/cli/rollback
