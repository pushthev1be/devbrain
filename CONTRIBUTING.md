# Contributing to DevBrain

Thanks for helping. Bug reports, fixes, docs and new stack detectors are all welcome.

## Before you start

- **Small fix or docs change:** open a pull request directly.
- **New feature or behaviour change:** open an issue first so we can agree on the
  shape before you write it. DevBrain has some deliberate design rules (see
  [Engineering & Architectural Decisions](README.md#engineering--architectural-decisions)),
  and a quick check saves a rewrite.
- Look for issues labelled `good first issue` if you want somewhere to begin.

## Setup

You need Node.js 22 and git. No API key or database is required.

```bash
git clone https://github.com/pushthev1be/devbrain.git
cd devbrain
npm ci --ignore-scripts
npm run build
npm test
```

Everything runs offline. Storage defaults to a local JSON file, and Gemini is
optional; set `DEVBRAIN_MOCK=true` to stub it out entirely.

To keep your real memory untouched while you work, point DevBrain at a scratch
home directory, e.g. `HOME=$(mktemp -d) devbrain setup`.

## Repository layout

| Path | What it is |
|---|---|
| `packages/core` | Storage, search, ranking, redaction, hooks logic — most changes land here |
| `packages/cli` | The `devbrain` command |
| `packages/mcp` | MCP server, HTTP transport and dashboard |
| `plugin/` | The local Claude Code plugin. `plugin/dist` is **built output, committed on purpose** |
| `plugin-remote/` | The directory-listed plugin (skill + command only, talks to a self-hosted server) |
| `mods/devbrain-live` | Optional Claude Code mod showing a live session count |
| `scripts/` | Bundling, release and asset generators |

## Making a change

1. Branch from `main`.
2. Write the change with a test next to it (`*.test.ts` beside the source file).
3. Run `npm run build && npm test`.
4. **If you touched `packages/`, commit the rebuilt `plugin/dist/` too.** Installing
   a Claude Code plugin runs no build step, so the bundles must be in git.
   `bundles.test.ts` fails if they are stale, and CI checks that the build leaves
   no diff.
5. If you changed the stack detector or the logo, run `npm run icons` or
   `npm run brand`; the tests tell you by name when you forgot.
6. Open a pull request and fill in the template.

### Rules that keep DevBrain honest

- **Secrets never enter memory.** Any new path that stores or sends text goes
  through `redact.ts`. Add a test with a fake secret.
- **No model on the capture path.** Capture and recall must work with no AI
  service. Gemini may improve results; it may not be required.
- **The dashboard stays on loopback** unless explicitly exposed with a token.
  Don't loosen `httpGuard.ts` without a security test.
- **Keep it lean.** No dead code, no speculative options, no new dependency for
  something a few lines can do.

## Commit messages

Short, imperative, and specific: `fix: dedupe ignores whitespace in error text`.
Prefixes (`fix:`, `feat:`, `docs:`, `test:`, `refactor:`, `chore:`) are welcome
but not enforced.

## Releases

Maintainers only. Merging to `main` is picked up by the Claude directory, which
rescans and can publish `plugin-remote/` automatically, so version bumps in
`plugin.json` and `npm run release:plugin` are done by a maintainer, not in
contributor PRs.

## Reporting security issues

Please don't open a public issue. See [SECURITY.md](SECURITY.md).

By contributing you agree your work is released under the [MIT License](LICENSE)
and that you'll follow the [Code of Conduct](CODE_OF_CONDUCT.md).
