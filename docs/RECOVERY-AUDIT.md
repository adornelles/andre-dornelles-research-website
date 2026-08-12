# Recovery audit

Snapshot date: 12 August 2026 (America/Sao_Paulo)

## Provenance

- Recovered checkout: `C:\Users\a_dor\Documents\Codex\2026-08-05\referenced-chatgpt-conversation-this-is-an`
- Local branch: `main`
- Last local commit before recovery: `d88bef67646c915967ba4e38b8497f2c14b62ec9`
- Source commit of the latest ChatGPT Sites deployment: `4f811f7923feae0e40e9a6aaaeb5329cfaa15949`
- Recovery method: read-only fetch from the existing Sites source followed by a clean fast-forward of the local branch
- Recovered tree relationship: `4f811f7` is a direct descendant of `d88bef6`
- Existing Sites project record: `.openai/hosting.json` (retained only for legacy traceability)

The local tree at `4f811f7` therefore matched the source attached to deployment version 4 before the portability changes were made.

## Recovered implementation

| Item | State | Evidence |
| --- | --- | --- |
| Homepage | Recovered in full | `app/page.tsx` and successful static export at `/` |
| Navigation with Work | Recovered in full | Work links remain in desktop and mobile navigation |
| Homepage case highlight | Recovered in full | Transformation Archetypes feature remains on the homepage |
| Work route | Recovered in full | `/work/food-systems-transformation-archetypes/` is generated during build |
| Full case study | Recovered in full | `app/work/food-systems-transformation-archetypes/page.tsx` |
| CV | Recovered in full | `public/Andre-Zuanazzi-Dornelles-CV-2026.pdf` |
| Public professional and evidence links | Recovered in full | Content tests verify LinkedIn, Lattes, DOI and scientific repository links |
| Hero and social artwork | Recovered in full | `public/hero-theme2-v2.png` and `public/og.png` |
| Icon | Recovered in full | `public/favicon.svg` |
| Fonts | Recovered in full | System font stacks; no remote font dependency |
| Git history | Recovered in full | Four original commits from `ba08f4d` through `4f811f7` |
| Canonical Git remote | Not located | No remote was configured in the recovered checkout and no matching repository was visible in the connected GitHub scope |

No project element is currently classified as "recovered partially" or "located but inaccessible". The canonical external repository is classified as "not located"; this does not mean that no private or otherwise inaccessible repository exists outside the connected scope.

## Original technical inventory

- Language: TypeScript, React JSX and CSS
- Original framework/runtime: Vinext/Vite targeting a Cloudflare Worker
- Package manager: npm, with `package-lock.json`
- Original hosting integration: ChatGPT Sites Vite plugin, optional Sites authentication helper, Worker entrypoint and `.openai/hosting.json`
- Unused starter integrations present in the recovered source: D1/Drizzle and R2-related packages and examples
- Original public routes: `/` and `/work/food-systems-transformation-archetypes`
- Original development assets: website source, Theme 2 hero artwork, Open Graph image, favicon and CV

## Deployed-state comparison

The public deployment URL required ChatGPT authentication when tested without an owner bypass. With the existing owner access, the homepage, Work case and CV responded successfully. The legacy deployment returned 404 for `robots.txt` and `sitemap.xml`. These are deployment-state findings, not deficiencies in the recovered content.

No legacy deployment, access rule or file was deleted or disabled during recovery.
