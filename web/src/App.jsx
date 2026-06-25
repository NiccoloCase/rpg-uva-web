const authors = [
  "Niccolo Caselli",
  "Francesco Massafra",
  "Ippokratis Pantelidis",
  "Myriam Thabet",
  "Pepijn van Wijk",
  "Shiguang Wu",
];

const navItems = [
  ["Abstract", "abstract"],
  ["Study", "setup"],
  ["Findings", "findings"],
  ["Figures", "figures"],
  ["Citation", "citation"],
];

const benchmarks = [
  {
    name: "Original domains",
    metric: "Sports, Beauty, Toys, CDs",
    detail:
      "Reproduces RPG's reported top-k accuracy, semantic-ID scaling, cold-start behavior, and inference-scaling claims on the Amazon categories used in the original paper.",
  },
  {
    name: "New domains",
    metric: "Pet Supplies, Video Games",
    detail:
      "Tests whether RPG's conclusions generalize beyond the original benchmark domains, including long-tail and popularity-bias behavior.",
  },
];

const modelRows = [
  ["RPG", "Parallel semantic-ID prediction with graph-constrained decoding", "Main reproduced model"],
  ["SASRec", "Sequential item-ID self-attention baseline", "Original comparison point"],
  ["Parameter-matched SASRec", "Higher-capacity item-ID baseline", "Tests whether RPG's gain survives stronger tuning"],
  ["Brute-force RPG scoring", "Exact catalogue scoring with the same RPG scorer", "Diagnoses graph-decoding approximation and runtime"],
];

const findings = [
  {
    title: "RPG's main accuracy trend reproduces, but with caveats.",
    body:
      "Under the released implementation settings, RPG remains competitive and often improves over the original SASRec baseline, with reproduced NDCG@10 values within roughly 2.2% to 4.6% of the original paper on the four main datasets.",
  },
  {
    title: "Baseline capacity explains part of the reported advantage.",
    body:
      "A parameter-matched SASRec baseline narrows the gap substantially, becomes competitive on Sports and Beauty, outperforms RPG on Toys, and leaves RPG clearly ahead only on CDs.",
  },
  {
    title: "Cold-start improvements are domain-dependent.",
    body:
      "RPG performs best across cold-start buckets on Sports and shows partial gains on Beauty, Toys, and Pet, but SASRec variants dominate on CDs and parameter-matched SASRec remains strongest on Games.",
  },
  {
    title: "Graph access works; final ranking is the bottleneck.",
    body:
      "The RPG decoding graph is semantically aligned, reciprocal, clustered, and globally connected. Larger graph budgets expose many more targets, but NDCG@10 barely rises, indicating that reachable targets are often not ranked high enough.",
  },
  {
    title: "Graph decoding scales cleanly, but brute force is a strong runtime baseline.",
    body:
      "High-budget graph decoding closely approximates exhaustive RPG scoring while visiting a tiny fraction of the catalogue, yet optimized chunked brute-force scoring remains slightly faster at the evaluated 500k-candidate scale.",
  },
];

const figures = [
  {
    src: "/assets/parameter_matched_results.png",
    alt: "Parameter-matched SASRec comparison across datasets",
    label: "Figure 1",
    title: "Capacity-matched baseline comparison",
    caption:
      "Increasing SASRec capacity substantially narrows the gap to RPG and changes which model is strongest on several datasets.",
  },
  {
    src: "/assets/cold_start_analysis.png",
    alt: "Cold-start NDCG@10 across frequency buckets and datasets",
    label: "Figure 2",
    title: "Cold-start generalizability",
    caption:
      "RPG's cold-start advantage is clearest on Sports, weaker on Beauty, Toys, and Pet, and not robust on CDs or Games.",
  },
  {
    src: "/assets/performance_figure_sports.png",
    alt: "Inference time and memory scaling on Sports",
    label: "Figure 3",
    title: "Inference-efficiency scaling",
    caption:
      "Graph decoding keeps runtime and peak CUDA memory nearly flat as the candidate pool grows, while SASRec full-sort inference scales sharply with catalogue size.",
  },
  {
    src: "/assets/weak_strong_components.png",
    alt: "Weak and strong components in the RPG decoding graph",
    label: "Figure 4",
    title: "Decoding graph connectivity",
    caption:
      "The item graph is not globally fragmented: the largest weak component covers the graph across the evaluated datasets.",
  },
  {
    src: "/assets/reachability.png",
    alt: "Target reachability and NDCG@10 as graph budget increases",
    label: "Figure 5",
    title: "Reachability versus final ranking",
    caption:
      "Increasing the graph budget makes targets reachable much more often, but final NDCG@10 improves only weakly.",
  },
  {
    src: "/assets/graph_vs_bf.png",
    alt: "Graph decoding compared with brute-force RPG scoring",
    label: "Figure 6",
    title: "Graph decoding versus brute force",
    caption:
      "Graph decoding rapidly approaches exhaustive RPG Recall@10 and top-10 overlap as graph budget increases.",
  },
];

const citation = `@article{caselli2026reproducing_rpg,
  title   = {Reproducing RPG: Generating Long Semantic IDs in Parallel},
  author  = {Caselli, Niccolo and Massafra, Francesco and Pantelidis, Ippokratis and Thabet, Myriam and van Wijk, Pepijn and Wu, Shiguang},
  journal = {Project paper},
  year    = {2026}
}`;

function App() {
  return (
    <div className="site-shell">
      <nav className="top-nav" aria-label="Page navigation">
        <a className="mark" href="#top">
          Reproducing RPG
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
        <h1>Reproducing RPG: Generating Long Semantic IDs in Parallel</h1>
        <p className="subtitle">
          A reproduction and diagnostic study of graph-constrained decoding for
          generative recommendation
        </p>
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
            href="https://github.com/NiccoloCase/RPG-uva"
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
              We reproduce and diagnose RPG, a generative recommender that
              predicts long semantic IDs in parallel and maps token-level
              predictions back to valid items through graph-constrained
              decoding.
            </p>
            <p>
              The study evaluates whether RPG's reported accuracy,
              semantic-ID scaling, cold-start, and inference-efficiency claims
              reproduce, and whether they generalize under stronger baseline
              tuning, new dataset domains, and beyond-accuracy metrics.
            </p>
          </div>
          <aside className="claim-box">
            <p className="small-label">Central takeaway</p>
            <p>
              RPG's scalability motivation is validated, but its practical
              advantage is more conditional: stronger baselines close much of
              the gap, and final ranking quality is the main bottleneck after
              graph-based candidate access.
            </p>
          </aside>
        </section>

        <section className="paper-section" id="setup">
          <div className="section-header">
            <p className="section-label">Setup</p>
            <h2>What the reproduction tests</h2>
          </div>

          <div className="setup-grid">
            <div>
              <h3>Datasets</h3>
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
              <h3>Compared systems</h3>
              <table className="model-table">
                <thead>
                  <tr>
                    <th>System</th>
                    <th>Mechanism</th>
                    <th>Role in the study</th>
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
            <span>Recall and NDCG at 5/10</span>
            <span>ARP and APLT fairness metrics</span>
            <span>Hyperparameter sweeps</span>
            <span>Cold-start frequency buckets</span>
            <span>Graph reachability diagnostics</span>
          </div>
        </section>

        <section className="paper-section findings-section" id="findings">
          <div className="section-header">
            <p className="section-label">Findings</p>
            <h2>What the reproduction shows</h2>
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
