# André Dornelles Research Website

The source for André Zuanazzi Dornelles's public research portfolio. The site
positions his work across data science, AI, systemic risk, transdisciplinary
research, and decision support under uncertainty.

The current implementation is a fully static Next.js website. It has no
database, authentication requirement, analytics tracker, or application
backend. The generated `out/` directory can be served by any static host.

## Public routes

- `/` — profile, research domains, featured work, methods, experience,
  publications, education, professional service, contact, and CV download.
- `/work/food-systems-transformation-archetypes/` — an auditable case study of
  the published food-systems transformation archetypes research.
- `/work/undesirable-resilience-bridging-concept/` — a conceptual synthesis
  case study of the published bridging-concept paper on undesirable
  resilience in social-ecological systems.
- `/robots.txt` and `/sitemap.xml` — generated discovery metadata.
- `/404.html` — static not-found page.

## Architecture

- TypeScript and React 19
- Next.js App Router with `output: "export"`
- Static assets in `public/`
- Source-level content-boundary tests plus exported-site route/link tests
- No runtime environment variables; `NEXT_PUBLIC_SITE_URL` is used only at
  build time to generate canonical URLs, Open Graph URLs, robots, and sitemap
- Optional build-time `NEXT_PUBLIC_BASE_PATH` support for project hosting such
  as `https://owner.github.io/repository/`

The historical `.openai/hosting.json` file is retained solely to identify the
legacy ChatGPT Sites deployment. It is not imported by the build and is not the
canonical deployment configuration.

## Requirements

- Node.js 22.13.0 or newer
- npm, using the committed `package-lock.json`

## Install and run

```bash
npm ci
copy .env.example .env.local
npm run dev
```

On macOS or Linux, replace `copy` with `cp`. Set `NEXT_PUBLIC_SITE_URL` to the
complete deployed site root. Set `NEXT_PUBLIC_BASE_PATH` only when the host
serves the website below an origin-level subpath. For local development,
omitting both uses `http://localhost:3000`.

## Validate and build

```bash
npm run lint
npm run test:content
npm run build
node --test tests
```

Or run the full sequence:

```bash
npm run check
```

The static export is written to `out/`. Preview that exact output locally with:

```bash
npm run preview
```

## Deployment

Any static host can publish `out/`. A deployment must:

1. install with `npm ci`;
2. set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin;
3. run `npm run build`;
4. publish the contents of `out/`;
5. verify `/`, the Work route, the CV, `robots.txt`, `sitemap.xml`, and an
   unknown route without authentication.

Provider-specific instructions and rollback checks are in
[`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md).

## Content integrity

The Work case intentionally distinguishes individual and shared contributions.
It records 36 acquired metrics while identifying five structural metrics as
clustering inputs. It does not claim causal effects, turnkey reproducibility,
AI or LLM use in the historical study, measured policy impact, or sole ownership
of shared methodology and analysis.

Primary references:

- [Open-access article](https://doi.org/10.1007/s11625-022-01102-5)
- [Scientific repository](https://github.com/adornelles/FoodSystemsTransformationArchetypes)

## Licensing

- Source code: [MIT](LICENSE).
- Original website prose: CC BY 4.0, subject to the exclusions and attribution
  terms in [CONTENT-LICENSE.md](CONTENT-LICENSE.md).
- The CV, personal material, website artwork, scientific publications, data,
  figures, third-party logos, and linked repository material are not
  automatically licensed by those grants.

Dependencies retain their own licences.

## Known limitations

- The portfolio currently has two detailed Work cases.
- The social image and hero artwork do not yet carry a separate reuse licence.
- External-link availability is checked during release validation rather than
  made a blocking unit test, to avoid failures caused by third-party downtime.
- Final canonical metadata depends on setting `NEXT_PUBLIC_SITE_URL` correctly
  in the deployment environment.

## Legacy deployment

The OpenAI Sites version remains a temporary, separately hosted prototype. Do
not delete or restrict it until an independent production deployment, domain,
anonymous-access test, and rollback record have all been verified.
