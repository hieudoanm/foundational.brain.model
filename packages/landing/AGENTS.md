# packages/landing — foundational.brain.model site

Next.js 16 (App Router) static-export page + Tailwind CSS v4 + DaisyUI 5,
depolyed to GitHub Pages at
`https://hieudoanm.github.io/foundational.brain.model/` (`basePath` in
production). Styling follows the editorial story-page language of
<https://aidemos.atmeta.com/universal-brain/blog/> — numbered sections,
hairline rules, serif display headings.

## Commands

```bash
pnpm install
pnpm run dev      # dev server
pnpm run build    # static export → out/
pnpm run lint
pnpm run typecheck
```

## Structure

- `src/app/layout.tsx` — fonts (Inter + Newsreader via `next/font`),
  metadata, globals.css import
- `src/app/page.tsx` — the single editorial page: hero + numbered sections
  (Goal / Data / Model / Inference / Platform / Status) + conclusion
- `src/app/globals.css` — Tailwind v4 + DaisyUI `fbm-light` (default) /
  `fbm-dark` (`prefersdark`, follows system — no toggle) + `.eyebrow` /
  `.codeblock` helpers

## Conventions

- Keep `output: "export"` — static HTML only, no server features.
- `basePath`/`assetPrefix` are `/foundational.brain.model` in production;
  `next/link`/metadata handle it, raw asset URLs must include it.
- Content must stay truthful to the repo state — the model is a v0.0.1
  scaffold with no published checkpoint; do not invent benchmarks.

## Validation

`pnpm run lint` + `pnpm run typecheck` + `pnpm run build` (must emit
`out/`).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
