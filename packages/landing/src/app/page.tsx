import type { FC, ReactNode } from 'react';

const REPO = 'https://github.com/hieudoanm/foundational.brain.model';
const TRAINING = 'https://github.com/hieudoanm/foundational.brain.training';

const TopBar: FC = () => (
  <header className="border-base-300 mx-auto flex w-full max-w-3xl items-center justify-between border-b px-6 py-4">
    <a href="#top" className="font-serif text-lg font-semibold tracking-tight">
      Foundational Brain
    </a>
    <nav className="flex items-center gap-5 text-sm">
      <a
        className="text-base-content/70 hover:text-base-content transition-colors"
        href={`${REPO}#readme`}>
        GitHub
      </a>
      <a
        className="text-base-content/70 hover:text-base-content transition-colors"
        href={TRAINING}>
        Training repo
      </a>
    </nav>
  </header>
);

const Section: FC<{
  n: string;
  id: string;
  title: string;
  children: ReactNode;
}> = ({ n, id, title, children }) => (
  <section id={id} className="border-base-300 scroll-mt-8 border-t py-14">
    <p className="eyebrow mb-3">{n}</p>
    <h2 className="font-serif mb-6 text-3xl font-semibold tracking-tight sm:text-4xl">
      {title}
    </h2>
    <div className="text-base-content/75 space-y-4 text-[1.0625rem] leading-8">
      {children}
    </div>
  </section>
);

/* Decorative OPM-MEG sensor array + field trace for the hero. */
const SensorField: FC = () => {
  const dots = Array.from({ length: 45 }, (_, i) => ({
    x: 20 + (i % 9) * 80 + (Math.floor(i / 9) % 2) * 40,
    y: 14 + Math.floor(i / 9) * 26,
    r: 3 + ((i * 7) % 3),
  }));
  return (
    <svg
      aria-hidden="true"
      className="mt-12 w-full"
      viewBox="0 0 720 160"
      fill="none">
      {dots.map((d, i) => (
        <circle
          key={i}
          cx={d.x}
          cy={d.y}
          r={d.r}
          className="fill-primary/30"
        />
      ))}
      <path
        d="M0 138 C 60 96, 120 152, 180 122 S 300 76, 360 112 S 480 152, 540 108 S 660 70, 720 110"
        stroke="var(--color-primary)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M0 148 C 60 124, 120 156, 180 140 S 300 112, 360 132 S 480 154, 540 132 S 660 108, 720 130"
        stroke="var(--color-accent)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
};

/* signals → tokens flow diagram for the Data section. */
const TokenFlow: FC = () => {
  const steps = [
    ['signals.zarr', 'time × sensors'],
    ['temporal patches', '100 samples'],
    ['+ geometry', 'pos · type · channel'],
    ['tokens', 't × c × d_model'],
  ];
  return (
    <div className="mt-6 flex flex-nowrap items-center gap-x-2 overflow-x-auto pb-1">
      {steps.map(([name, sub], i) => (
        <span key={name} className="flex flex-none items-center gap-2">
          {i > 0 && <span className="text-base-content/40">→</span>}
          <span className="border-base-300 bg-base-200 rounded-box flex-none border px-3 py-2 text-center">
            <span className="block whitespace-nowrap font-mono text-xs font-medium">
              {name}
            </span>
            <span className="text-base-content/50 block whitespace-nowrap font-mono text-[0.65rem]">
              {sub}
            </span>
          </span>
        </span>
      ))}
      <span className="text-base-content/40 flex-none">→</span>
      <span className="border-primary/40 bg-primary/5 text-primary rounded-box flex flex-none whitespace-nowrap border px-3 py-2 font-mono text-xs font-medium">
        transformer encoder
      </span>
    </div>
  );
};

/* Public OPM-MEG corpus — numbers from foundational.brain.training
   docs/DATASET_CATALOGUE.md (verified 2026-12-11). */
const CORPUS = [
  { name: 'zenodo_11126593', label: 'Neurodevelopmental beta', subj: 53, gib: 23 },
  { name: 'ose_nictitaku209', label: 'OSE paired OPM/SQUID/EEG', subj: 5, gib: 15 },
  { name: 'mendeley_p3dfxmky46', label: 'Wearable MEG stepping', subj: 3, gib: 10 },
  { name: 'zenodo_8161058', label: 'Video telemetry MEG', subj: 7, gib: 6.8 },
  { name: 'ucl_opm_auditory', label: 'UCL OPM auditory', subj: 1, gib: 0.73 },
];
const CorpusChart: FC = () => (
  <div className="border-base-300 mt-6 rounded-box border p-5">
    <div className="mb-4 flex flex-wrap gap-x-8 gap-y-2">
      {[
        ['5', 'public datasets'],
        ['~69', 'participants'],
        ['~55 GiB', 'raw data'],
        ['low hundreds', 'of hours'],
      ].map(([v, l]) => (
        <div key={l}>
          <p className="font-serif text-2xl font-semibold">{v}</p>
          <p className="text-base-content/50 text-xs">{l}</p>
        </div>
      ))}
    </div>
    <div className="space-y-2">
      {CORPUS.map((d) => (
        <div
          key={d.name}
          className="flex flex-nowrap items-center gap-3 whitespace-nowrap">
          <span className="w-40 shrink-0 truncate font-mono text-[0.65rem] sm:w-48">
            {d.name}
          </span>
          <div className="bg-base-300 h-3 min-w-0 flex-1 overflow-hidden rounded-full">
            <div
              className="bg-primary/70 h-full rounded-full"
              style={{ width: `${(d.gib / 23) * 100}%` }}
            />
          </div>
          <span className="text-base-content/60 w-24 shrink-0 text-right font-mono text-[0.65rem]">
            {d.subj} subj · {d.gib} GiB
          </span>
        </div>
      ))}
    </div>
    <p className="text-base-content/50 pt-3 text-xs">
      one bar per study, sized by raw download; corpus totals are
      catalogue-level estimates
    </p>
  </div>
);

/* Benchmark task registry — statuses verbatim from foundational-bench
   tasks.py; blocked tasks emit no scores by design. */
const TASKS = [
  ['auditory_evoked', 'cls/reg', 'blocked', 'no stimulus-class labels'],
  ['somatosensory', 'cls', 'blocked', 'no labelled trials'],
  ['motor', 'reg', 'blocked', 'kinematics unvalidated'],
  ['oscillatory', 'reg/cls', 'blocked', 'no ground truth'],
  ['evoked_response', 'reg', 'runnable', 'stimulus-locked averages'],
  ['movement_kinematics', 'reg', 'runnable', 'OptiTrack trajectories'],
  ['spatial_representation', 'retrieval', 'blocked', 'no spatial labels'],
  ['cross_device_transfer', 'all', 'blocked', 'paired data not downloaded'],
] as const;
const TaskBoard: FC = () => (
  <div className="border-base-300 mt-6 rounded-box border p-5">
    <div className="mb-3 flex items-baseline gap-3">
      <p className="font-serif text-2xl font-semibold">8 tasks declared.</p>
      <p className="text-base-content/50 text-xs">
        2 runnable · 6 blocked pending labels or validation
      </p>
    </div>
    <div className="space-y-1.5">
      {TASKS.map(([name, kind, status, note]) => (
        <div
          key={name}
          className="flex items-center gap-3 text-xs"
          title={note}>
          <span className="w-44 truncate font-mono sm:w-56">{name}</span>
          <span className="text-base-content/40 w-16 font-mono">{kind}</span>
          <span
            className={`rounded-full border px-2 py-0.5 font-mono text-[0.65rem] ${
              status === 'runnable'
                ? 'border-success/40 text-success'
                : 'border-base-300 text-base-content/50'
            }`}>
            {status}
          </span>
          <span className="text-base-content/40 hidden truncate sm:inline">
            {note}
          </span>
        </div>
      ))}
    </div>
    <p className="text-base-content/50 pt-3 text-xs">
      registry lives in foundational-bench; blocked tasks refuse to emit
      scores rather than fabricate numbers
    </p>
  </div>
);

/* Preset size comparison — dims verified against models/configuration.py. */
const PRESETS = [
  { name: 'xtiny', dim: 128, depth: 6, heads: 2 },
  { name: 'tiny', dim: 192, depth: 12, heads: 3 },
  { name: 'small', dim: 384, depth: 12, heads: 6 },
  { name: 'base', dim: 768, depth: 12, heads: 12 },
];
const PresetChart: FC = () => (
  <div className="border-base-300 mt-6 space-y-2 rounded-box border p-4">
    {PRESETS.map((p) => (
      <div key={p.name} className="flex items-center gap-3">
        <span className="w-14 font-mono text-xs font-medium">{p.name}</span>
        <div className="bg-base-300 h-4 flex-1 overflow-hidden rounded-full">
          <div
            className="bg-primary h-full rounded-full"
            style={{ width: `${(p.dim / 768) * 100}%` }}
          />
        </div>
        <span className="text-base-content/60 w-36 text-right font-mono text-[0.65rem]">
          d={p.dim} · L={p.depth} · H={p.heads}
        </span>
      </div>
    ))}
    <p className="text-base-content/50 pt-1 text-xs">
      encoder width (d_model), bar scaled to base = 768
    </p>
  </div>
);

const Page: FC = () => (
  <div
    id="top"
    className="bg-base-100 text-base-content min-h-screen font-sans">
    <TopBar />

    <main className="mx-auto w-full max-w-3xl px-6">
      {/* Hero */}
      <div className="pt-20 pb-16">
        <p className="eyebrow mb-5">OPM-MEG foundation model</p>
        <h1 className="font-serif text-5xl leading-[1.05] font-semibold tracking-tight sm:text-6xl">
          One encoder for
          <br />
          magnetoencephalography.
        </h1>
        <p className="text-base-content/70 mt-8 max-w-xl text-lg leading-8">
          A foundation model for OPM-MEG — the newest generation of MEG
          sensors — with geometry-aware tokenizers, an encoder-only
          transformer, and a small inference package that turns preprocessed
          recordings into embeddings.
        </p>
        <div className="mt-10 flex items-center gap-3">
          <a
            href={REPO}
            className="btn btn-primary btn-sm rounded-full text-white">
            GitHub repository
          </a>
          <a
            href={`${REPO}/blob/main/packages/python/README.md`}
            className="btn btn-ghost btn-sm rounded-full">
            Package README
          </a>
        </div>
        <SensorField />
      </div>

      <Section n="01" id="goal" title="Goal">
        <p>
          Optically pumped magnetometers (OPM-MEG) measure the brain&rsquo;s
          magnetic field with sensor arrays that are lighter, closer to the
          scalp, and denser than conventional MEG. That density is only useful
          if something can read it — this project trains a single encoder to
          turn OPM-MEG recordings into reusable representations for downstream
          neuroscience and clinical tasks.
        </p>
        <p>
          The model repo holds the inference side: checkpoints, tokenizers,
          the transformer, and the API a platform consumes. Training lives in
          the companion{' '}
          <a className="link link-primary" href={TRAINING}>
            foundational.brain.training
          </a>{' '}
          repository.
        </p>
      </Section>

      <Section n="02" id="data" title="Data">
        <p>
          The model reads <em>preprocessed</em> runs — a directory with{' '}
          <code className="code code-sm">meta.json</code> and{' '}
          <code className="code code-sm">signals.zarr</code>, produced by the
          preprocessing stage of the training pipeline. Raw{' '}
          <code className="code code-sm">.fif</code>/BIDS ingest is
          intentionally out of scope for the inference package.
        </p>
        <p>
          Geometry-aware tokenizers turn each recording into tokens that carry
          sensor identity, position and type alongside the signal — so the
          encoder can attend to <em>where</em> and <em>when</em> activity
          happens, not just the waveform.
        </p>
        <TokenFlow />
        <CorpusChart />
      </Section>

      <Section n="03" id="model" title="Model">
        <p>
          An encoder-only transformer over time–sensor tokens, pretrained with
          a masked-prediction objective; the decoder exists only for
          pretraining and is discarded afterwards. Checkpoints come in four
          presets — <code className="code code-sm">xtiny</code>,{' '}
          <code className="code code-sm">tiny</code>,{' '}
          <code className="code code-sm">small</code>,{' '}
          <code className="code code-sm">base</code> — trading embedding
          dimension and depth for footprint.
        </p>
        <PresetChart />
        <p>
          The inference package is deliberately small: PyTorch, NumPy and Zarr
          are the only hard dependencies. CPU and GPU both work; no training
          code is required to load a checkpoint and encode a run.
        </p>
      </Section>

      <Section n="04" id="inference" title="Inference">
        <p>
          Load a checkpoint, point it at a preprocessed run directory, and get
          embeddings at three granularities:
        </p>
        <pre className="codeblock mt-6">{`from foundational_brain import load_model

model = load_model("checkpoints/opm-xtiny.pt",
                   recording_meta=meta_json)
out = model.encode("path/to/preprocessed/run")

out.per_window   # (n_windows, d_model)
out.per_sensor   # (n_windows, n_channels, d_model)
out.per_token    # (n_tokens_total, d_model)`}</pre>
        <p className="text-base-content/60 pt-2 text-sm">
          Install with <code className="code code-sm">uv sync</code> inside{' '}
          <code className="code code-sm">packages/python</code>, or{' '}
          <code className="code code-sm">pip install torch numpy zarr</code>{' '}
          plus this package.
        </p>
      </Section>

      <Section n="05" id="platform" title="Platform">
        <p>
          Downstream platforms don&rsquo;t import the internals — they consume
          the{' '}
          <code className="code code-sm">
            foundational_brain.adapters.universal_brain
          </code>{' '}
          adapter, a stable interface exposing a model card, encode methods
          and device requirements. It is the integration point for
          Universal Brain Extensions and any other platform that wants to
          host this checkpoint.
        </p>
      </Section>

      <Section n="06" id="status" title="Status">
        <p>
          <strong>v0.0.1 scaffold.</strong> The package API, tokenizers,
          model code and tests are in place; no release checkpoint is
          published yet. The first tagged release ships the inference
          package as a source tarball via CI.
        </p>
        <TaskBoard />
      </Section>

      {/* Conclusion */}
      <section className="border-base-300 border-t py-16 text-center">
        <h2 className="font-serif text-3xl font-semibold tracking-tight">
          Open weights, open code.
        </h2>
        <p className="text-base-content/60 mx-auto mt-4 max-w-md text-sm leading-6">
          The inference package is MIT-licensed. Training code, datasets and
          checkpoints live in the companion repositories.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <a href={REPO} className="btn btn-outline btn-sm rounded-full">
            Source
          </a>
          <a href={TRAINING} className="btn btn-outline btn-sm rounded-full">
            Training
          </a>
        </div>
      </section>
    </main>

    <footer className="border-base-300 text-base-content/50 border-t">
      <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 py-6 text-xs">
        <span>Foundational Brain</span>
        <span>MIT · Hieu Doan</span>
      </div>
    </footer>
  </div>
);

export default Page;
