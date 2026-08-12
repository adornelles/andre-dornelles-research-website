# ChatGPT Sites dependency audit

The canonical implementation is now a framework-standard static export. ChatGPT Sites is treated as a legacy deployment target, not as architectural authority.

| Recovered dependency | Original purpose | Classification | Migration treatment |
| --- | --- | --- | --- |
| `.openai/hosting.json` | Identified the Sites project | Deploy-only | Retained as an inert legacy record; not imported by application or build code |
| `build/sites-vite-plugin.ts` | Injected Sites-specific Vite behaviour | Deploy-only / removable | Removed from the canonical build |
| `app/chatgpt-auth.ts` | Optional ChatGPT Sites authentication helper | Deploy-only / removable | Removed; the independent export has no authentication requirement |
| `vite.config.ts` | Vinext, Worker and Sites plugin configuration | Replaceable | Replaced by standard Next.js static-export configuration |
| `worker/index.ts` | Cloudflare Worker entrypoint | Replaceable / unnecessary | Removed because the portfolio has no server-side requirements |
| D1/Drizzle files and examples | Starter database capability | Unnecessary | Removed; the portfolio does not use a database |
| R2 and Cloudflare development packages | Starter storage/runtime capability | Unnecessary | Removed from dependencies |
| Vinext | Next-compatible Vite runtime | Replaceable | Replaced with Next.js App Router and `output: "export"` |

## Canonical runtime

- Node.js 22.13.0 or newer
- npm with the committed lockfile
- Next.js static export
- No database, backend, authentication, analytics or environment secret
- Optional `NEXT_PUBLIC_SITE_URL` only sets absolute canonical and discovery URLs at build time

The generated `out/` directory can be served by any static host. The application does not call ChatGPT Sites at runtime and can be opened anonymously when the chosen host permits anonymous access.

## Legacy deploy boundary

The `.openai/hosting.json` file may remain while the old deployment is retained for rollback and comparison. It must not be copied into a published build artifact, used by CI to select production, or treated as the canonical deployment record.
