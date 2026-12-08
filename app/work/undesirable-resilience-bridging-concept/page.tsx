import type { Metadata } from "next";
import Link from "next/link";
import { BRIDGING_WORK_URL, OG_IMAGE_URL, withBasePath } from "@/lib/site";

export const metadata: Metadata = {
  title: "Lock-in as a Bridging Concept for Undesirable Resilience — Work",
  description:
    "A conceptual synthesis case in turning fragmented synonyms for undesirable resilience into a common entry point, with lock-in as the bridging concept.",
  alternates: { canonical: BRIDGING_WORK_URL },
  openGraph: {
    type: "article",
    url: BRIDGING_WORK_URL,
    title: "Lock-in as a Bridging Concept for Undesirable Resilience — Work",
    description:
      "A conceptual synthesis case in turning fragmented synonyms for undesirable resilience into a common entry point, with lock-in as the bridging concept.",
    images: [OG_IMAGE_URL],
  },
};

const paperUrl = "https://doi.org/10.1017/sus.2020.15";
const thesisUrl = "https://centaur.reading.ac.uk/109492/";

const workflow = [
  [
    "01",
    "Convene",
    "Bring the sOcioLock-in working group together at Leipzig in 2018, at an sDiv-supported synthesis workshop, to work through how undesirable resilience is named across disciplines.",
  ],
  [
    "02",
    "Define the terms",
    "Discuss and define the synonym set — 10 terms — as an author team during the workshop, with definitions drawn from the key literature and current use in social-ecological systems research. The list is explicitly non-exhaustive.",
  ],
  [
    "03",
    "Search",
    "Search Web of Science and Scopus independently. Main searches June–August 2018, with a secondary search in February 2019; literature window 1970–2018.",
  ],
  [
    "04",
    "Standardise",
    "Express counts as papers per million to control for the databases’ bias toward natural and biomedical sciences, and split the period at 2000 to avoid anachronistic comparisons.",
  ],
  [
    "05",
    "Compare",
    "Compare frequency, evenness (coefficient of variation) and diversity across nine disciplines held equal for the main comparison.",
  ],
  [
    "06",
    "Propose",
    "Propose the term that is most frequent and most evenly shared — lock-in — as a bridging concept, with an integrative definition, not a replacement vocabulary.",
  ],
];

const decisions = [
  [
    "Non-exhaustive synonym list",
    "Grounded the comparison in terms experts actually use, identified at the Leipzig workshop.",
    "A defensible, inspectable frame — not a claim to have captured every term in use.",
  ],
  [
    "Two databases, analysed independently",
    "Web of Science and Scopus assign disciplines incompatibly, so their results cannot be merged naively.",
    "Two parallel accounts instead of one falsely precise combined count.",
  ],
  [
    "Nine disciplines held equal",
    "Prevented large fields from dominating the comparison by volume alone.",
    "Evenness across disciplines becomes visible — the property a bridging concept needs.",
  ],
  [
    "Period split at 2000",
    "Avoided anachronistic comparisons across eras with very different publication volumes.",
    "Cleaner recent-period comparison (2000–2018), with the longer window retained for context.",
  ],
  [
    "Standardise per million papers",
    "Controlled for database bias toward natural and biomedical sciences.",
    "Frequency reflects disciplinary use, not just database coverage.",
  ],
];

const chartRows = [
  { label: "Resilience", value: "17,505", width: 100 },
  { label: "All 10 synonyms combined", value: "4,256", width: 24 },
  { label: "Lock-in alone", value: "1,697", width: 10 },
];

const benefits = [
  [
    "01",
    "A common starting point",
    "Ecologists, economists, geographers, sociologists and policy researchers can enter the same conversation about a system that will not change, without first having to translate between parallel vocabularies for the same phenomenon.",
  ],
  [
    "02",
    "Evidence that can travel",
    "Findings gathered in one field become legible in another. Work on carbon lock-in in energy, on infrastructure and farming systems, or on degraded landscapes can be compared and accumulated, instead of remaining inside separate literatures.",
  ],
  [
    "03",
    "Attention on reversibility",
    "For sustainability and environmental change, the practical question is whether a harmful state can be reversed, and at what cost. A shared concept of lock-in keeps that question — and the possibility of transformation — at the centre of the discussion.",
  ],
];

export default function UndesirableResilienceBridgingConcept() {
  return (
    <>
      <a className="skip-link" href="#case-content">
        Skip to case content
      </a>

      <header className="case-nav" aria-label="Case navigation">
        <Link className="case-nav-home" href="/" aria-label="André Dornelles, home">
          AZD
        </Link>
        <nav aria-label="On this page">
          <a href="#problem">Problem</a>
          <a href="#workflow">Pipeline</a>
          <a href="#decisions">Decisions</a>
          <a href="#findings">Findings</a>
          <a href="#benefits">Benefits</a>
        </nav>
      </header>

      <main id="case-content" className="case-page">
        <section className="case-hero" aria-labelledby="case-title">
          <div className="case-hero-copy">
            <p className="case-breadcrumb">
              <Link href="/">Work</Link> / Conceptual synthesis · Undesirable resilience
            </p>
            <p className="case-overline">Conceptual synthesis case · 2020</p>
            <h1 id="case-title">
              Lock-in as a bridging concept for undesirable resilience<span>.</span>
            </h1>
            <p className="case-deck">
              How a Leipzig synthesis workshop — convened by the sOcioLock-in
              working group to produce a publishable paper — and a
              cross-disciplinary literature analysis turned fragmented synonyms
              into a common entry point for talking about systems that resist
              transformation.
            </p>
            <p>
              Dornelles, A. Z. et al. (2020). Towards a bridging concept for
              undesirable resilience in social-ecological systems.{" "}
              <em>Global Sustainability</em> 3, e20. My first-author paper from
              my PhD at the University of Reading.
            </p>
            <div className="case-actions">
              <a
                className="button button-primary"
                href={paperUrl}
                target="_blank"
                rel="noreferrer"
              >
                Read the paper ↗
              </a>
              <a className="button" href={paperUrl} target="_blank" rel="noreferrer">
                DOI 10.1017/sus.2020.15 ↗
              </a>
            </div>
          </div>
          <dl className="case-stats" aria-label="Study scope">
            <div>
              <dt>Synonyms compared</dt>
              <dd>10</dd>
            </div>
            <div>
              <dt>Databases</dt>
              <dd>2</dd>
            </div>
            <div>
              <dt>Literature window</dt>
              <dd>1970–2018</dd>
            </div>
            <div>
              <dt>Disciplines</dt>
              <dd>9</dd>
            </div>
            <div>
              <dt>“Lock-in” papers, 2000–2018</dt>
              <dd>1,697</dd>
            </div>
            <div>
              <dt>Expert workshop origin</dt>
              <dd>Leipzig, 2018</dd>
            </div>
          </dl>
        </section>

        <section className="case-proposition" aria-label="Professional proposition">
          <p>
            I make contested concepts <strong>comparable and inspectable</strong> —
            so a system that resists change can be discussed across disciplines
            without erasing what each discipline means.
          </p>
          <span>
            Demonstrated here for undesirable resilience in social-ecological
            systems.
          </span>
        </section>

        <section className="case-section" aria-labelledby="origin-title">
          <div className="case-section-index">Origin — Leipzig</div>
          <div className="case-section-body">
            <h2 id="origin-title">The sOcioLock-in workshop, Leipzig, 2018.</h2>
            <figure style={{ margin: "0 0 2rem" }}>
              <a href={withBasePath("/leipzig-workshop.jpg")}>
                <img
                  src={withBasePath("/leipzig-workshop.jpg")}
                  alt="Group photograph of the sOcioLock-in workshop participants standing outdoors in front of a brick building in Leipzig, 2018"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </a>
              <figcaption style={{ marginTop: "0.75rem", color: "var(--ink-soft)" }}>
                The sOcioLock-in working group, Leipzig, 2018.
              </figcaption>
            </figure>
            <h3>An sDiv-supported synthesis workshop</h3>
            <div className="case-two-column-copy">
              <p>
                This paper is a joint effort of the working group “sOcioLock-in”
                and an outcome of a workshop supported by sDiv, the Synthesis
                Centre of the German Centre for Integrative Biodiversity
                Research (iDiv) Halle-Jena-Leipzig (DFG FZT 118). The synonym
                set, the definitions and the comparison were working-group
                products from the start.
              </p>
              <p>
                It was my first published paper as first author, written during
                my PhD, and it grew directly out of this working group.
              </p>
            </div>
          </div>
        </section>

        <section className="case-section case-problem" id="problem" aria-labelledby="problem-title">
          <div className="case-section-index">01 — The system problem</div>
          <div className="case-section-body">
            <h2 id="problem-title">
              “Resilience” sounds like a good thing — until the system that
              persists is the problem.
            </h2>
            <div className="case-two-column-copy">
              <p>
                Resilience is widely used as if it were inherently desirable.
                Yet many social-ecological systems persist in states that
                reinforce vulnerability or block transformation — degraded,
                inequitable, or unsustainable states that endure precisely
                because the system is resilient.
              </p>
              <p>
                That phenomenon — undesirable resilience — is discussed across
                disciplines under different names. Each field developed its own
                vocabulary, so the same underlying dynamics risk being talked
                past one another, duplicated, or missed entirely when evidence
                needs to travel across fields.
              </p>
            </div>
            <aside className="case-callout">
              <span>Decision risk</span>
              <p>
                Calling persistence “resilience” without asking whether what
                persists is desirable can conceal lock-in — and make a harmful
                status quo look like a success.
              </p>
            </aside>
          </div>
        </section>

        <section className="case-section workflow-section" id="workflow" aria-labelledby="workflow-title">
          <div className="case-section-index">02 — Audit pipeline</div>
          <div className="case-section-body">
            <h2 id="workflow-title">From a Leipzig workshop to a comparable count.</h2>
            <ol className="workflow-list">
              {workflow.map(([number, title, text]) => (
                <li key={number}>
                  <span className="workflow-number">{number}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <h3>Resilience dwarfed its synonyms — and lock-in led the synonyms</h3>
            <p>
              Papers in the nine Web of Science areas, 2000–2018. Counts as
              reported in the paper.
            </p>
            <div>
              {chartRows.map((row) => (
                <div key={row.label} style={{ margin: "1rem 0" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "1rem",
                    }}
                  >
                    <strong>{row.label}</strong>
                    <span>{row.value}</span>
                  </div>
                  <div
                    aria-hidden="true"
                    style={{
                      height: "0.75rem",
                      marginTop: "0.35rem",
                      width: `${row.width}%`,
                      minWidth: "2rem",
                      background: "var(--aqua)",
                    }}
                  />
                </div>
              ))}
            </div>
            <p>
              Source: Dornelles et al. (2020). The paper’s Figure 1 plots the
              same terms’ frequency over time, 1970–2018. This chart is
              redrawn from the reported counts, not a reproduction of Figure 1.
            </p>
          </div>
        </section>

        <section className="case-section decisions-section" id="decisions" aria-labelledby="decisions-title">
          <div className="case-section-index">03 — Material decisions</div>
          <div className="case-section-body">
            <h2 id="decisions-title">
              The result depends on choices that should remain visible.
            </h2>
            <div className="decision-table" role="table" aria-label="Material analytical decisions">
              <div className="decision-row decision-head" role="row">
                <span role="columnheader">Decision</span>
                <span role="columnheader">Why</span>
                <span role="columnheader">Consequence</span>
              </div>
              {decisions.map(([decision, reason, consequence]) => (
                <div className="decision-row" role="row" key={decision}>
                  <strong role="cell">{decision}</strong>
                  <span role="cell">{reason}</span>
                  <span role="cell">{consequence}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="case-section findings-section" id="findings" aria-labelledby="findings-title">
          <div className="case-section-index">04 — What emerged</div>
          <div className="case-section-body">
            <h2 id="findings-title">
              Lock-in was the most shared language for a system that won’t change.
            </h2>
            <div className="archetype-grid" aria-label="Findings">
              <article>
                <span>01</span>
                <h3>Most frequent</h3>
                <p>
                  Of the synonyms compared, lock-in was the most frequently
                  used — 1,697 papers in the nine Web of Science areas in
                  2000–2018, within 4,256 for the synonyms combined.
                </p>
              </article>
              <article>
                <span>02</span>
                <h3>Most evenly shared</h3>
                <p>
                  Lock-in was also used most evenly across disciplines — the
                  practical requirement for a term that has to travel between
                  fields without belonging to only one of them.
                </p>
              </article>
              <article>
                <span>03</span>
                <h3>A bridge, not a takeover</h3>
                <p>
                  Lock-in is proposed as a bridging concept — a common entry
                  point — not as a unifying term that overwrites disciplinary
                  nuance.
                </p>
              </article>
            </div>
            <div className="finding-statement">
              <p>
                The paper’s definition centres on reversibility and
                plausibility: whether a locked-in state can plausibly be
                reversed, and at what cost, is what makes the concept useful
                for judging transformation.
              </p>
              <span>
                These are patterns of term use in the published literature —
                not causal effects, and not evidence that any single field’s
                usage is “correct”. The claim is narrower and stronger for it:
                if disciplines need a shared starting point for undesirable
                resilience, the evidence points to lock-in.
              </span>
            </div>
          </div>
        </section>

        <section className="case-section" id="benefits" aria-labelledby="benefits-title">
          <div className="case-section-index">05 — Benefits of a bridging concept</div>
          <div className="case-section-body">
            <h2 id="benefits-title">
              A shared term lets different sciences work on the same problem.
            </h2>
            <div className="case-two-column-copy">
              <p>
                Sustainability and environmental change do not sit inside one
                discipline. A food system, an energy system or a landscape is
                at once ecological, economic, technological and social —
                studied by fields that developed separate vocabularies for the
                same dynamics of persistence and resistance to change.
              </p>
              <p>
                A bridging concept gives those fields a common entry point. It
                does not merge them or replace their own terms; it gives
                researchers, and the people who use their work, a place to meet
                where comparison becomes possible.
              </p>
            </div>
            <div className="archetype-grid" aria-label="Benefits of a bridging concept">
              {benefits.map(([number, title, text]) => (
                <article key={number}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <aside className="case-callout">
              <span>What is gained</span>
              <p>
                Problems like climate adaptation, biodiversity loss and
                food-system transformation are shared problems. A bridging
                concept is how separate sciences pool what they know about
                them — each field keeping its own precision, while gaining a
                language the others can use.
              </p>
            </aside>
          </div>
        </section>

        <section className="case-closing" aria-labelledby="closing-title">
          <p className="case-section-index">The wider thread</p>
          <h2 id="closing-title">
            Define the terms. Make them comparable. Test the choice. Expose the boundary.
          </h2>
          <p>
            This case is the conceptual origin of the lock-in thread that runs
            through my PhD thesis and into WP1 of my current research agenda:
            a way of working that turns a contested, fragmented vocabulary
            into a comparable, inspectable comparison. The paper is Chapter 2
            of my PhD thesis,{" "}
            <em>
              Lock-in mechanisms in global food systems: implications for
              sustainability and food security
            </em>
            .{" "}
            <a href={thesisUrl} target="_blank" rel="noreferrer">
              Read the thesis record ↗
            </a>
          </p>
          <div className="case-actions">
            <a className="button button-primary" href="mailto:azdornelles@gmail.com">
              Discuss a collaboration
            </a>
            <Link className="button" href="/">
              Return to profile
            </Link>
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
