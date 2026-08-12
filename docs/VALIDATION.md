# Validation record

Validation date: 12 August 2026 (America/Sao_Paulo)

## Reproducible checks

| Check | Environment or command | Result |
| --- | --- | --- |
| Dependency installation | Clean directory, `npm ci` | Passed; 317 packages installed and 0 vulnerabilities reported |
| Security audit | `npm audit` after dependency update | Passed; 0 known vulnerabilities reported |
| Lint | `npm run lint` | Passed |
| TypeScript and production build | `npm run build` | Passed with Next.js 16.3.0 |
| Test suite | `node --test tests/*.test.mjs` | Passed: 8/8 |
| Exported routes | Build output inspection and HTTP checks | `/`, Work, `robots.txt`, `sitemap.xml` and custom 404 generated |
| Internal root-relative links | Automated resolution against `out/` | Passed |
| Claim boundaries | Source and exported-content tests | Passed |
| Accessibility safeguards | Exported HTML/CSS checks | Passed for landmarks, one H1 per page, skip links, image alternatives, focus indication and reduced-motion rule |
| Palette contrast | Computed WCAG contrast for recurring text colours against the true-black background | Passed at AA threshold (4.5:1 or greater) |
| Secret patterns | Tracked-text scan for private-key and common token prefixes | No matching secret pattern found |

The clean-build verification used the available Node.js 24.14 runtime, which
satisfies the declared minimum `>=22.13.0`. GitHub Actions repeated
installation, lint, build and tests successfully on Node.js 22.13.0.

## Static HTTP checks

A local static server returned:

- `200` for the homepage
- `200` for the Transformation Archetypes case
- `200` for the CV PDF
- `200` for `robots.txt`
- `200` for `sitemap.xml`
- `404` for an unknown route, using the exported custom not-found page

These checks establish static-host compatibility and route availability; they are not described as visual validation.

## External-link observations

Springer and Elsevier DOI destinations, the GitHub profile, the scientific repository and the Lattes profile responded to automated requests. Cambridge returned HTTP 429 and LinkedIn returned its anti-automation status, so those two destinations were not proven broken and require an ordinary browser check.

## Validation still required before production

- Screen-reader smoke test
- Browser verification of LinkedIn and the Cambridge DOI destination
- Performance and asset-size measurement against the independent preview

## GitHub Pages path validation

The proposed project-site configuration was also built with:

- `NEXT_PUBLIC_SITE_URL=https://adornelles.github.io/andre-dornelles-research-website`
- `NEXT_PUBLIC_BASE_PATH=/andre-dornelles-research-website`

The build generated all six static routes and passed lint plus all 8 tests. The
link-resolution tests verified that root-relative scripts, styles, artwork, CV
and internal routes carry the project base path while still resolving to the
corresponding exported files. The same configuration was subsequently deployed
and validated at the preview URL below.

## Independent preview deployment

Deployment date: 12 August 2026

- Preview URL: `https://adornelles.github.io/andre-dornelles-research-website/`
- Initial preview source commit: `5e4a5be2bfe2ea0ff51ca9ce4cda85e26cf43105`
- GitHub Actions run: `31630944881`
- Deployment ID: `5875592613`
- Pages configuration: public, GitHub Actions workflow, HTTPS enforced
- CI and deployment conclusion: success

Anonymous HTTP validation returned `200` for the homepage, Work case, CV,
hero image, Open Graph image, favicon, `robots.txt`, and `sitemap.xml`. An
unknown route returned the expected `404`. The deployed HTML contains the
canonical preview URL, Work and CV paths, preserves the five-metric/non-causal
claim boundaries, and contains no ChatGPT authentication integration.

Visual browser validation covered:

- homepage at 1440 × 900 and 390 × 844;
- Transformation Archetypes at 1440 × 900 and 390 × 844;
- no horizontal overflow at either width;
- no broken image elements;
- expected true-black and teal Theme 2 treatment;
- visible keyboard focus on the skip link;
- no browser console errors or warnings.

Screenshots are retained in `docs/evidence/`. The evidence was committed after
the initial preview without application changes, so its publication may have a
newer deployment SHA. These observations validate the independent preview,
not a custom-domain production release.
