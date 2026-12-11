# AGENTS.md — foundational.brain.model

OPM-MEG foundation model: an open model + inference package for
optically-pumped-magnetometer MEG recordings. Companion training code
lives in `foundational.brain.training`; the platform consumer is
`universal.brain.extensions` (via `adapters/`).

## Structure

- `packages/python/` — `foundational_brain` uv project (src layout):
  `inference/` (load checkpoints, encode preprocessed runs → embeddings),
  `models/` (encoder-only transformer + decoder for pretraining),
  `tokenizers/` (geometry-aware OPM-MEG/eeg/fmri/fnirs/ieeg/meg tokenizers),
  `adapters/` (Universal Brain Extensions platform contract),
  `tests/`. Python pinned `>=3.13,<3.14` (antspyx-style constraints do not
  apply here, but torch wheels drive the floor)
- `packages/landing/` — `@fbm/landing`, Next.js 16 static-export site →
  GitHub Pages (`/foundational.brain.model` basePath in production).
  Editorial styling modelled on aidemos.atmeta.com/universal-brain
- `.github/workflows/ci.yaml` — on every push: pytest + `uv build
  --sdist`; refreshes the rolling `latest` GitHub Release; `v*` tags get
  a versioned release too

## Commands

```bash
pnpm install                 # workspace root — installs @fbm/landing deps
pnpm build && pnpm lint && pnpm typecheck   # turbo over packages/*

cd packages/python
uv sync && uv run pytest -q  # python package
uv build --sdist             # dist/*.tar.gz — the release artifact
```

## Conventions

- pnpm 12 + Node 26 + Turborepo; JS packages are `@fbm/*`.
- `packages/landing` is a static export (`output: "export"`), no server
  features; `basePath` is `/foundational.brain.model` in production.
- Python package import name is `foundational_brain` (src layout under
  `packages/python/src/`); dist name stays `foundational-brain-model`.
- Husky hooks (when installed): pre-commit runs lint-staged (prettier),
  commit-msg enforces Conventional Commits (commitlint).
- Release asset = the sdist tarball only (`uv build --sdist`); the `latest`
  release tag is recreated on every green push — do not rely on its tag
  object staying stable.

## Validation

`pnpm build && pnpm lint && pnpm typecheck` green;
`cd packages/python && uv run pytest -q` green; `uv build --sdist`
produces `dist/foundational_brain_model-*.tar.gz`.
