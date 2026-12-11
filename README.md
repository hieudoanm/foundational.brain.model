# foundational.brain.model

Standalone inference package for the OPM-MEG foundation model —
load checkpoints, encode preprocessed OPM-MEG recordings, extract
embeddings. CPU and GPU. No training dependencies.

Training code lives in the companion repo
[`foundational.brain.training`](https://github.com/hieudoanm/foundational.brain.training).

## Layout

- `packages/python/` — the inference package (`inference`, `models`,
  `tokenizers`, `adapters`) + tests; uv project

## Install
```bash
cd packages/python
uv sync   # or: pip install torch numpy zarr
```

## Usage
```python
from foundational_brain import load_model

model = load_model("checkpoints/opm-xtiny.pt",
                   recording_meta=meta_json)
out = model.encode("path/to/preprocessed/run")
out.per_window   # (n_windows, d_model)
out.per_sensor   # (n_windows, n_channels, d_model)
out.per_token    # (n_tokens_total, d_model)
```

Input format: a preprocessed run directory (`meta.json` +
`signals.zarr`) produced by `python -m preprocessing` in the training
repo. Raw `.fif`/BIDS ingest is intentionally out of scope here.

## Outputs
Embeddings are distributed representations — NOT interpretable brain
maps. See `docs/MODEL_CARD.md` in the training repo.

## Status
v0.0.1 scaffold — no release checkpoint published yet; API and
tests are ready (see `tests/`).
