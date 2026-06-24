const authors = [
  "Samuele Punzo",
  "Ippokratis Pantelidis",
  "Francesco Massafra",
  "Salvatore Lo Sardo",
  "Niccolo Caselli",
];

const navItems = [
  ["Abstract", "abstract"],
  ["Setup", "setup"],
  ["Findings", "findings"],
  ["Figures", "figures"],
  ["Citation", "citation"],
];

const benchmarks = [
  {
    name: "IntPhys2",
    metric: "VOE accuracy",
    detail:
      "Controlled possible versus impossible scenes organized around permanence, immutability, spatio-temporal continuity, and solidity.",
  },
  {
    name: "MVP",
    metric: "Pair consistency",
    detail:
      "Minimal video pairs adapted from video question answering into binary physical-plausibility probing.",
  },
];

const modelRows = [
  ["V-JEPA", "Predictive joint embedding", "Strongest overall"],
  ["VideoMAE", "Masked video reconstruction", "Competitive on MVP"],
  ["LTX-Video", "Diffusion video generation", "Weaker but non-trivial signal"],
];

const findings = [
  {
    title: "Predictive pretraining exposes the strongest physics signal.",
    body:
      "Across both benchmarks, the most accessible representations come from the V-JEPA family, especially when the probe can attend over temporal tokens.",
  },
  {
    title: "Physics information is not uniformly distributed across depth.",
    body:
      "Early layers are weakest. MVP improves most clearly toward later layers, while IntPhys2 often peaks in the middle-to-late part of the backbone.",
  },
  {
    title: "Readout capacity changes what can be recovered.",
    body:
      "Linear probes recover only part of the signal. MLP and temporal attentive probes reveal much stronger information, particularly on MVP.",
  },
  {
    title: "Temporal controls separate dynamics from shortcuts.",
    body:
      "Frame shuffling and single-frame repetition sharply reduce MVP performance, while some IntPhys2 scores survive shuffling and suggest order-insensitive cues.",
  },
];

const figures = [
  {
    src: "/assets/exp2-mlp.png",
    alt: "Layerwise MLP probe depth profiles",
    label: "Figure 1",
    title: "Layerwise emergence of physics information",
    caption:
      "MVP generally improves toward later layers; IntPhys2 is less monotonic and more often peaks before the final layer.",
  },
  {
    src: "/assets/exp3-probe-comparison.png",
    alt: "Probe comparison across model families",
    label: "Figure 2",
    title: "Readout accessibility under different probes",
    caption:
      "The gap between linear, MLP, and temporal attentive probes shows how directly the physics signal can be read from frozen features.",
  },
  {
    src: "/assets/ltx-mlp-heatmap.png",
    alt: "LTX-Video MLP performance over denoising noise level and transformer block",
    label: "Figure 3",
    title: "LTX-Video MLP denoising heatmap",
    caption:
      "For the diffusion backbone, the strongest MLP probe scores appear at specific denoising stages and middle blocks rather than improving monotonically.",
  },
  {
    src: "/assets/exp4.png",
    alt: "Temporal control experiment results",
    label: "Figure 4",
    title: "Temporal control conditions",
    caption:
      "The control experiments test whether performance depends on intact temporal order or survives with static and order-insensitive cues.",
  },
];

const citation = `@article{punzo2026video_intuitive_physics,
  title   = {Do Video Foundation Models Understand Intuitive Physics? A Layerwise Probing Analysis},
  author  = {Punzo, Samuele and Pantelidis, Ippokratis and Massafra, Francesco and Lo Sardo, Salvatore and Caselli, Niccolo},
  journal = {Project paper},
  year    = {2026}
}`;

function App() {
  return (
    <div className="site-shell">
      <nav className="top-nav" aria-label="Page navigation">
        <a className="mark" href="#top">
          Intuitive Physics in Video FMs
        </a>
        <div className="nav-links">
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </div>
      </nav>

      <header className="masthead" id="top">
        <p className="kicker">Academic project page</p>
        <h1>Do Video Foundation Models Understand Intuitive Physics?</h1>
        <p className="subtitle">A Layerwise Probing Analysis</p>
        <p className="authors">{authors.join(", ")}</p>
        <p className="affiliation">University of Amsterdam</p>
        <div className="action-row" aria-label="Paper links">
          <a
            className="action-button primary-action"
            href="/assets/paper.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Paper PDF
          </a>
          <a
            className="action-button"
            href="https://github.com/fomo-uva-video/Probe4Physics"
            target="_blank"
            rel="noreferrer"
          >
            <svg
              className="github-icon"
              viewBox="0 0 16 16"
              aria-hidden="true"
              focusable="false"
            >
              <path
                fill="currentColor"
                d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 0 1 8 3.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
              />
            </svg>
            GitHub
          </a>
        </div>
      </header>

      <main>
        <section className="paper-section abstract-grid" id="abstract">
          <div className="section-label">Abstract</div>
          <div className="abstract-copy">
            <p>
              We study whether pretrained video foundation models encode
              intuitive-physics information in their frozen representations, and
              how that information is distributed across model families, layers,
              and probe types.
            </p>
            <p>
              Using frozen-feature probing on IntPhys2 and Minimal Video Pairs,
              we compare predictive joint-embedding models, masked reconstruction
              models, and a diffusion-based video generator. The strongest
              overall results come from the V-JEPA family; VideoMAE remains
              competitive, while LTX-Video recovers weaker but still meaningful
              physical signal.
            </p>
          </div>
          <aside className="claim-box">
            <p className="small-label">Central takeaway</p>
            <p>
              Intuitive-physics knowledge emerges reliably in pretrained video
              representations, but its accessibility depends on learning
              objective, representational depth, and readout mechanism.
            </p>
          </aside>
        </section>

        <section className="paper-section" id="setup">
          <div className="section-header">
            <p className="section-label">Setup</p>
            <h2>What is being probed</h2>
          </div>

          <div className="setup-grid">
            <div>
              <h3>Benchmarks</h3>
              <div className="definition-list">
                {benchmarks.map((benchmark) => (
                  <article key={benchmark.name} className="definition-row">
                    <div>
                      <h4>{benchmark.name}</h4>
                      <p>{benchmark.metric}</p>
                    </div>
                    <p>{benchmark.detail}</p>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <h3>Model families</h3>
              <table className="model-table">
                <thead>
                  <tr>
                    <th>Family</th>
                    <th>Objective</th>
                    <th>Observed pattern</th>
                  </tr>
                </thead>
                <tbody>
                  {modelRows.map(([family, objective, pattern]) => (
                    <tr key={family}>
                      <td>{family}</td>
                      <td>{objective}</td>
                      <td>{pattern}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="protocol-line">
            <span>Frozen backbones</span>
            <span>Layerwise features</span>
            <span>Linear, MLP, temporal attentive probes</span>
            <span>Frame-shuffled and single-frame controls</span>
          </div>
        </section>

        <section className="paper-section findings-section" id="findings">
          <div className="section-header">
            <p className="section-label">Findings</p>
            <h2>What the experiments show</h2>
          </div>

          <div className="finding-list">
            {findings.map((finding, index) => (
              <article className="finding-row" key={finding.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{finding.title}</h3>
                  <p>{finding.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="paper-section figures-section" id="figures">
          <div className="section-header">
            <p className="section-label">Figures</p>
          </div>

          <div className="figure-list">
            {figures.map((figure) => (
              <figure className="paper-figure" key={figure.title}>
                <div className="figure-image-wrap">
                  <img src={figure.src} alt={figure.alt} />
                </div>
                <figcaption>
                  <p className="small-label">{figure.label}</p>
                  <div>
                    <h3>{figure.title}</h3>
                    <p>{figure.caption}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="paper-section citation-section" id="citation">
          <div className="section-header">
            <p className="section-label">Citation</p>
            <h2>BibTeX</h2>
          </div>
          <pre>{citation}</pre>
        </section>
      </main>
    </div>
  );
}

export default App;
