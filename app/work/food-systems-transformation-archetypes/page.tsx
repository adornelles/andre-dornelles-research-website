import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Food Systems Transformation Archetypes — Work",
  description:
    "An auditable case study in harmonising longitudinal indicators, validating clustering choices, and interpreting systemic change across 161 national food systems.",
  alternates: { canonical: "/work/food-systems-transformation-archetypes/" },
  openGraph: {
    type: "article",
    url: "/work/food-systems-transformation-archetypes/",
    title: "Food Systems Transformation Archetypes — Work",
    description:
      "An auditable case study in longitudinal indicators, clustering choices, and systemic change across 161 national food systems.",
    images: ["/og.png"],
  },
};

const paperUrl = "https://doi.org/10.1007/s11625-022-01102-5";
const repositoryUrl =
  "https://github.com/adornelles/FoodSystemsTransformationArchetypes";

const workflow = [
  ["01", "Acquire", "Search 12 public or official databases for indicators spanning food-system structure and outcomes."],
  ["02", "Harmonise", "Standardise country names and reshape sources into a comparable country–year–value schema."],
  ["03", "Filter", "Apply coverage criteria so periods and durations can be compared without presenting sparse records as equivalent."],
  ["04", "Estimate change", "Use medians of the first and last five observations to reduce sensitivity to single endpoint years."],
  ["05", "Select inputs", "Retain five non-strongly-correlated structure metrics as clustering inputs; keep outcomes analytically distinct."],
  ["06", "Construct", "Scale using median and median absolute deviation, then apply hierarchical clustering."],
  ["07", "Validate", "Use 30 cluster-validity indices, group-difference tests, and five-year interval analyses to probe the solution."],
  ["08", "Expose", "Publish collated data, sequential R scripts, harmonisation resources, and result files for public inspection."],
];

const decisions = [
  ["National systems as the unit", "Enabled consistent cross-country comparison over two decades.", "A global view, while explicitly sacrificing within-country detail."],
  ["Comparable coverage filters", "Reduced false equivalence between short, sparse, and sustained time series.", "A smaller but more defensible analytical frame."],
  ["Median-based endpoints", "Reduced the influence of anomalous single start or end years.", "More stable trend estimates, with temporal paths still compressed."],
  ["Five structure metrics", "Avoided treating all 36 acquired metrics as interchangeable model inputs.", "A focused typology whose selected dimensions remain visible."],
  ["Robust scaling and screening", "Limited dominance by scale and strongly correlated variables.", "Clusters reflect joint structure rather than unit magnitude alone."],
  ["Thirty-index validation", "Compared evidence across multiple validity criteria.", "Support for the selected scheme—not proof of a uniquely true taxonomy."],
];

const evidenceLinks = [
  ["Open-access article", paperUrl, "Framing, methods, results, contributions, and scientific limitations"],
  ["Repository overview", repositoryUrl, "Public directory-level map of the analytical artefacts"],
  ["Collated data", `${repositoryUrl}/tree/main/Collated%20data`, "Standardised country–year–value datasets"],
  ["R scripts", `${repositoryUrl}/tree/main/R%20scripts`, "Sequential data-preparation and analysis code"],
  ["Results", `${repositoryUrl}/tree/main/Results`, "Country-level archetype outputs"],
  ["Country-name harmonisation", `${repositoryUrl}/tree/main/Country%20look-up%20table`, "Cross-source naming reconciliation"],
];

export default function FoodSystemsTransformationArchetypes() {
  return (
    <>
      <a className="skip-link" href="#case-content">Skip to case content</a>

      <header className="case-nav" aria-label="Case navigation">
        <Link className="case-nav-home" href="/" aria-label="André Dornelles, home">AZD</Link>
        <nav aria-label="On this page">
          <a href="#problem">Problem</a>
          <a href="#contribution">Contribution</a>
          <a href="#workflow">Workflow</a>
          <a href="#findings">Findings</a>
          <a href="#evidence">Evidence</a>
          <a href="#limitations">Limitations</a>
        </nav>
      </header>

      <main id="case-content" className="case-page">
        <section className="case-hero" aria-labelledby="case-title">
          <div className="case-hero-copy">
            <p className="case-breadcrumb"><Link href="/">Work</Link> / Food systems transformation</p>
            <p className="case-overline">Foundational data-science case · 2022</p>
            <h1 id="case-title">
              From 161 National Food Systems to Three Transformation Archetypes<span>.</span>
            </h1>
            <p className="case-deck">
              How I helped turn heterogeneous longitudinal indicators into an
              interpretable and publicly auditable account of systemic change.
            </p>
            <div className="case-actions">
              <a className="button button-primary" href={paperUrl} target="_blank" rel="noreferrer">Read the paper ↗</a>
              <a className="button" href={repositoryUrl} target="_blank" rel="noreferrer">Inspect data and code ↗</a>
            </div>
          </div>
          <dl className="case-stats" aria-label="Study scope">
            <div><dt>Countries</dt><dd>161</dd></div>
            <div><dt>Study period</dt><dd>1995–2015</dd></div>
            <div><dt>Sources searched</dt><dd>12 databases</dd></div>
            <div><dt>Metrics acquired</dt><dd>36</dd></div>
            <div><dt>Clustering inputs</dt><dd>5 structure metrics</dd></div>
            <div><dt>Analytical environment</dt><dd>R</dd></div>
          </dl>
        </section>

        <section className="case-proposition" aria-label="Professional proposition">
          <p>I build <strong>auditable, reproducibility-oriented data-science workflows</strong> that turn complex, interconnected and longitudinal evidence into interpretable patterns for decisions under uncertainty.</p>
          <span>Demonstrated here for global food systems—not asserted as universal performance.</span>
        </section>

        <section className="case-section case-problem" id="problem" aria-labelledby="problem-title">
          <div className="case-section-index">01 — The system problem</div>
          <div className="case-section-body">
            <h2 id="problem-title">A system cannot be understood through productivity alone.</h2>
            <div className="case-two-column-copy">
              <p>
                Food-system evidence is commonly fragmented across agricultural
                production, nutrition, environmental pressure, and socioeconomic
                outcomes. Examined separately, these indicators can obscure how
                national systems change together—and which trade-offs persist.
              </p>
              <p>
                The analytical task was to make heterogeneous evidence comparable
                across countries and time, identify recurring patterns of
                co-transformation, and preserve enough transparency for others to
                inspect how the typology was constructed.
              </p>
            </div>
            <aside className="case-callout">
              <span>Decision risk</span>
              <p>Reading higher productivity as system-wide progress can conceal linked nutritional, environmental, and socioeconomic vulnerabilities.</p>
            </aside>
          </div>
        </section>

        <section className="case-section contribution" id="contribution" aria-labelledby="contribution-title">
          <div className="case-section-index">02 — Contribution</div>
          <div className="case-section-body">
            <h2 id="contribution-title">Individual responsibility, without erasing collective ownership.</h2>
            <div className="ownership-grid">
              <article>
                <p className="ownership-label">Directly attributed to André</p>
                <ul>
                  <li>Data curation</li>
                  <li>Data visualisation</li>
                  <li>Original manuscript draft</li>
                  <li>Corresponding authorship</li>
                </ul>
              </article>
              <article>
                <p className="ownership-label">Shared with co-authors</p>
                <ul>
                  <li>Conceptualisation and writing: all authors</li>
                  <li>Methodology and formal analysis</li>
                  <li>Verification of underlying data</li>
                  <li>Interpretation and revision</li>
                </ul>
              </article>
            </div>
            <p className="attribution-note">Source: the published CRediT contribution statement. The page does not claim sole ownership of methodology, analysis, or code.</p>
          </div>
        </section>

        <section className="case-section workflow-section" id="workflow" aria-labelledby="workflow-title">
          <div className="case-section-index">03 — Audit pipeline</div>
          <div className="case-section-body">
            <h2 id="workflow-title">From fragmented indicators to comparable trajectories.</h2>
            <ol className="workflow-list">
              {workflow.map(([number, title, text]) => (
                <li key={number}>
                  <span className="workflow-number">{number}</span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="case-section decisions-section" aria-labelledby="decisions-title">
          <div className="case-section-index">04 — Material decisions</div>
          <div className="case-section-body">
            <h2 id="decisions-title">The result depends on choices that should remain visible.</h2>
            <div className="decision-table" role="table" aria-label="Material analytical decisions">
              <div className="decision-row decision-head" role="row">
                <span role="columnheader">Decision</span><span role="columnheader">Why</span><span role="columnheader">Consequence</span>
              </div>
              {decisions.map(([decision, reason, consequence]) => (
                <div className="decision-row" role="row" key={decision}>
                  <strong role="cell">{decision}</strong><span role="cell">{reason}</span><span role="cell">{consequence}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="case-section findings-section" id="findings" aria-labelledby="findings-title">
          <div className="case-section-index">05 — What emerged</div>
          <div className="case-section-body">
            <h2 id="findings-title">Three empirical archetypes of co-transforming national food systems.</h2>
            <div className="archetype-grid" aria-label="Transformation archetypes">
              <article><span>01</span><h3>Rapidly expansionist</h3></article>
              <article><span>02</span><h3>Expansionist</h3></article>
              <article><span>03</span><h3>Consolidative</h3></article>
            </div>
            <div className="finding-statement">
              <p>
                The typology showed that productivity improvements did not, by
                themselves, correspond to resolution of malnutrition,
                environmental pressure, or socioeconomic vulnerability.
              </p>
              <span>These are associated patterns and co-transforming trends—not causal classes, deterministic development stages, or policy prescriptions.</span>
            </div>
          </div>
        </section>

        <section className="case-section evidence-section" id="evidence" aria-labelledby="evidence-title">
          <div className="case-section-index">06 — Public audit trail</div>
          <div className="case-section-body">
            <h2 id="evidence-title">Claims connect to inspectable artefacts.</h2>
            <div className="evidence-map" aria-label="Evidence chain">
              <div><span>Contribution</span><strong>Published CRediT statement</strong></div>
              <div><span>Method</span><strong>Article + sequential R scripts</strong></div>
              <div><span>Result</span><strong>Paper + country-level output</strong></div>
              <div><span>Boundary</span><strong>Visible limitations + non-claims</strong></div>
            </div>
            <div className="source-list">
              {evidenceLinks.map(([label, href, description]) => (
                <a key={label} href={href} target="_blank" rel="noreferrer">
                  <div><strong>{label}</strong><span>{description}</span></div>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
            <p className="licence-note">The article is published under CC BY 4.0. Repository visibility supports inspection; no separate repository licence was identified, so this page does not assert unrestricted reuse.</p>
          </div>
        </section>

        <section className="case-section limitations-section" id="limitations" aria-labelledby="limitations-title">
          <div className="case-section-index">07 — Limitations & non-claims</div>
          <div className="case-section-body">
            <h2 id="limitations-title">What the case supports—and where it stops.</h2>
            <div className="limitations-grid">
              <article>
                <h3>Scientific limitations</h3>
                <ul>
                  <li>National aggregation masks within-country heterogeneity.</li>
                  <li>The analysis does not distinguish every crop, livestock, or horticultural system.</li>
                  <li>Metric and period selection reflect data availability and quality.</li>
                  <li>Annualised change compresses non-linear temporal variation, partly probed through five-year intervals.</li>
                  <li>The design identifies patterns and differences, not causal effects.</li>
                </ul>
              </article>
              <article>
                <h3>Artefact limitations</h3>
                <ul>
                  <li>Documentation is directory-level, not a complete execution guide.</li>
                  <li>No inspected lockfile, automated tests, or one-command run establishes turnkey reproduction.</li>
                  <li>No separate repository licence was visible in the inspected root.</li>
                  <li>No measured policy adoption or downstream decision impact was identified.</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="case-closing" aria-labelledby="closing-title">
          <p className="case-section-index">What this demonstrates now</p>
          <h2 id="closing-title">Define the system. Make evidence comparable. Test the choices. Expose the boundary.</h2>
          <p>
            This case demonstrates the analytical discipline that now informs my
            work with AI, genomic, and clinical evidence. It transfers a way of
            working—not a claim that those domains use identical data or methods.
          </p>
          <div className="case-actions">
            <a className="button button-primary" href="mailto:azdornelles@gmail.com">Discuss a collaboration</a>
            <Link className="button" href="/">Return to profile</Link>
          </div>
        </section>
      </main>

      <footer className="case-footer">
        <p>André Zuanazzi Dornelles, PhD</p>
        <p>Data science & AI for decisions under uncertainty.</p>
        <a href="#case-content">Back to top ↑</a>
      </footer>
    </>
  );
}
