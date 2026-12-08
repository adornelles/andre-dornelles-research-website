import type { Metadata } from "next";
import Link from "next/link";
import { CV_PATH } from "@/lib/site";

export const metadata: Metadata = {
  title: "André Zuanazzi Dornelles, PhD | Data Science & AI Researcher",
  description:
    "Data science and AI researcher working across systemic risk, climate adaptation, food systems, public health, and decision support under uncertainty.",
};

const researchDomains = [
  {
    number: "01",
    title: "AI for personalised health",
    text: "Applying AI and large language models to genomic, clinical, and treatment-outcome data to support more personalised therapeutic decisions in major depressive disorder.",
  },
  {
    number: "02",
    title: "Climate & systemic risk",
    text: "Investigating interdependent and cascading risks, with a focus on citizen and community adaptation under climate uncertainty.",
  },
  {
    number: "03",
    title: "Food systems transformation",
    text: "Tracing long-run development pathways, lock-in mechanisms, and sustainability outcomes across interconnected food systems.",
  },
  {
    number: "04",
    title: "Environmental security",
    text: "Studying how environmental threats propagate through air quality, food security, biosecurity, and wider social systems.",
  },
  {
    number: "05",
    title: "Public health",
    text: "Using longitudinal evidence to examine health inequalities, non-communicable disease, and the wider determinants of population health.",
  },
  {
    number: "06",
    title: "Nature-related decisions",
    text: "Developing nature-climate scenarios and analytics that can make financial risk and uncertainty more decision-relevant.",
  },
];

const publications = [
  {
    year: "2022",
    title: "Transformation archetypes in global food systems",
    journal: "Sustainability Science",
    description:
      "A data-driven analysis of historical, intertwined trends in food-system structure and social and environmental outcomes across countries.",
    href: "https://doi.org/10.1007/s11625-022-01102-5",
  },
  {
    year: "2021",
    title:
      "Income inequality and non-communicable disease mortality and morbidity in Brazil States: a longitudinal analysis 2002–2017",
    journal: "The Lancet Regional Health – Americas",
    description:
      "A longitudinal panel analysis of income inequality, disease burden, and non-communicable disease risk factors across Brazilian states.",
    href: "https://doi.org/10.1016/j.lana.2021.100042",
  },
  {
    year: "2020",
    title:
      "Towards a bridging concept for undesirable resilience in social-ecological systems",
    journal: "Global Sustainability",
    description:
      "A cross-disciplinary examination of lock-in as a bridging concept for understanding dynamics that reinforce vulnerability or inhibit transformation.",
    href: "https://doi.org/10.1017/sus.2020.15",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-name">André Zuanazzi Dornelles, PhD</p>
            <div className="eyebrow">
              Data Science · AI · Systemic Risk
            </div>
            <span className="hero-rule" aria-hidden="true" />
            <h1 id="hero-title">
              Making complex<br />
              systems legible<br />
              for action<span>.</span>
            </h1>
          </div>
        </section>

        <nav className="section-nav" aria-label="Primary navigation">
          <a className="section-nav-mark" href="#top" aria-label="André Dornelles, home">AZD</a>
          <div>
            <a href="#about">About</a>
            <a href="#research">Research</a>
            <Link href="/work/food-systems-transformation-archetypes">Work</Link>
            <a href="#experience">Experience</a>
            <a href="#publications">Publications</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
            <a href={CV_PATH} download>CV ↓</a>
          </div>
        </nav>

        <section className="profile-strip" aria-label="Profile summary">
          <div>
            <span>Based in</span>
            <strong>Porto Alegre, Brazil</strong>
          </div>
          <div>
            <span>Current focus</span>
            <strong>AI, genomics & therapeutic decision support</strong>
          </div>
          <div>
            <span>Research mode</span>
            <strong>Transdisciplinary & translational</strong>
          </div>
          <div>
            <span>Decision context</span>
            <strong>Action under uncertainty</strong>
          </div>
        </section>

        <section className="section about" id="about" aria-labelledby="about-title">
          <div className="section-label">01 — Profile</div>
          <div className="about-content">
            <h2 id="about-title">
              The problem shapes the toolkit — <em>not the other way around.</em>
            </h2>
            <div className="about-copy">
              <p>
                I investigate complex problems shaped by interdependencies,
                uncertainty, and non-linear propagation mechanisms. My work spans
                food systems, climate adaptation, environmental security, public
                health, and nature-related financial decision-making.
              </p>
              <p>
                I work with large, multi-layered, and longitudinal datasets, using
                statistical modelling, causal inference, machine learning, and data
                visualisation. A transdisciplinary approach lets the real-world
                problem determine the questions, analytical choices, and forms of
                collaboration required.
              </p>
              <p>
                The goal is translational: to develop tools and evidence that remain
                technically rigorous while making complex relationships more
                interpretable, attributable, and useful for action.
              </p>
            </div>
          </div>
        </section>

        <section className="section research" id="research" aria-labelledby="research-title">
          <div className="section-heading-row">
            <div className="section-label">02 — Research domains</div>
            <h2 id="research-title">Interdependent systems. Decision-ready evidence.</h2>
          </div>
          <div className="domain-grid">
            {researchDomains.map((domain) => (
              <article className="domain-card" key={domain.number}>
                <span className="domain-number">{domain.number}</span>
                <h3>{domain.title}</h3>
                <p>{domain.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section featured-work" id="work" aria-labelledby="work-title">
          <div className="featured-work-intro">
            <div className="section-label">03 — Featured work</div>
            <p>Evidence of practice</p>
          </div>
          <article className="case-card">
            <div className="case-card-main">
              <p className="case-kicker">Food systems · Longitudinal data · R</p>
              <h2 id="work-title">
                From 161 National Food Systems to Three Transformation Archetypes
              </h2>
              <p className="case-summary">
                A data-driven case in harmonising longitudinal indicators,
                validating clustering choices, and making systemic change
                interpretable and publicly auditable.
              </p>
              <Link className="case-cta" href="/work/food-systems-transformation-archetypes">
                View the case <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="case-evidence" aria-label="Case evidence summary">
              <div><strong>161</strong><span>countries</span></div>
              <div><strong>21</strong><span>years · 1995–2015</span></div>
              <div><strong>12</strong><span>public or official databases</span></div>
              <div><strong>36</strong><span>metrics acquired</span></div>
            </div>
          </article>
          <article className="case-card">
            <div className="case-card-main">
              <p className="case-kicker">Social-ecological systems · Literature analysis · Conceptual synthesis</p>
              <h2>
                Lock-in as a Bridging Concept for Undesirable Resilience
              </h2>
              <p className="case-summary">
                A cross-disciplinary literature analysis that turned ten
                synonyms for undesirable resilience into a shared entry point,
                with lock-in as the bridging concept.
              </p>
              <Link className="case-cta" href="/work/undesirable-resilience-bridging-concept">
                View the case <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="case-evidence" aria-label="Case evidence summary">
              <div><strong>10</strong><span>synonyms compared</span></div>
              <div><strong>2</strong><span>databases · Web of Science & Scopus</span></div>
              <div><strong>9</strong><span>disciplines held equal</span></div>
              <div><strong>1,697</strong><span>“lock-in” papers · 2000–2018</span></div>
            </div>
          </article>
        </section>

        <section className="section methods" id="methods" aria-labelledby="methods-title">
          <div className="section-label section-label-light">04 — Methods & toolkit</div>
          <div className="methods-layout">
            <div>
              <h2 id="methods-title">From explanation to decision support.</h2>
              <p>
                Methods are selected for their fit with the question, the evidence,
                and the decision context — connecting description, inference,
                prediction, and evaluation.
              </p>
            </div>
            <div className="toolkit" aria-label="Technical toolkit">
              <div className="tool-group">
                <span>Modelling</span>
                <p>Causal inference · Bayesian modelling · Multivariate regression · Predictive modelling</p>
              </div>
              <div className="tool-group">
                <span>Machine learning</span>
                <p>Clustering · ML pipelines · Model evaluation · Large language models</p>
              </div>
              <div className="tool-group">
                <span>Languages</span>
                <p>R · Python · SQL</p>
              </div>
              <div className="tool-group">
                <span>Libraries & environments</span>
                <p>tidyverse · mlr3 · ggplot2 · NumPy · pandas · TensorFlow · JupyterLab · Git & GitHub</p>
              </div>
              <div className="tool-group">
                <span>Data</span>
                <p>Large-scale · Multi-layered · Longitudinal · Genomic & clinical</p>
              </div>
              <div className="tool-group">
                <span>Communication</span>
                <p>Data visualisation · Scenario analytics · Interpretable evidence · Stakeholder engagement</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section experience" id="experience" aria-labelledby="experience-title">
          <div className="section-heading-row">
            <div className="section-label">05 — Research experience</div>
            <h2 id="experience-title">Current and previous roles</h2>
          </div>

          <div className="experience-group">
            <div className="group-title"><span className="status-dot" /> Current</div>
            <article className="role role-featured">
              <div className="role-date">Dec 2025 — Present</div>
              <div className="role-main">
                <h3>Postdoctoral Researcher</h3>
                <p className="institution">AI and Data Science Centre, PUCRS</p>
                <p>
                  Researching personalised genetic analysis and therapeutic support
                  for major depressive disorder. The project integrates genomic data,
                  clinical information, and treatment outcomes using AI and large
                  language models to support personalised treatment decisions.
                </p>
              </div>
            </article>
          </div>

          <div className="experience-group previous-roles">
            <div className="group-title">Previous</div>
            <article className="role">
              <div className="role-date">2023</div>
              <div className="role-main">
                <h3>Postdoctoral Research Associate</h3>
                <p className="institution">University of Reading · INCAF project</p>
                <p>
                  Nature-climate scenarios and analytics for financial decision-making
                  under uncertainty.
                </p>
              </div>
            </article>
            <article className="role">
              <div className="role-date">2021 — 2022</div>
              <div className="role-main">
                <h3>Postdoctoral Research Associate</h3>
                <p className="institution">University of Reading · EMPOWER project</p>
                <p>
                  Research on empowering citizen and community adaptation to systemic
                  risks from climate change, connecting risk evidence with practical
                  adaptation contexts.
                </p>
              </div>
            </article>
            <article className="role">
              <div className="role-date">Oct — Dec 2021</div>
              <div className="role-main">
                <h3>Postdoctoral Research Associate</h3>
                <p className="institution">University of York · SysRisk project</p>
                <p>Systemic environmental risk analysis for threats to UK recovery from COVID-19.</p>
              </div>
            </article>
            <article className="role">
              <div className="role-date">2018 — 2020</div>
              <div className="role-main">
                <h3>Academic Mentor, Disability Advisory Service</h3>
                <p className="institution">University of Reading</p>
                <p>Tailored academic support and strategic planning for undergraduate students.</p>
              </div>
            </article>
            <article className="role">
              <div className="role-date">2017</div>
              <div className="role-main">
                <h3>Nutrition Resident</h3>
                <p className="institution">Grupo Hospitalar Conceição</p>
                <p>Multidisciplinary health promotion and disease prevention in Brazilian primary health care.</p>
              </div>
            </article>
            <article className="role">
              <div className="role-date">2014 — 2016</div>
              <div className="role-main">
                <h3>Registered Dietitian</h3>
                <p className="institution">Independent practice</p>
                <p>Individualised nutrition strategies focused on health promotion and sports performance.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="section publications" id="publications" aria-labelledby="publications-title">
          <div className="section-heading-row">
            <div className="section-label">06 — Selected publications</div>
            <h2 id="publications-title">Research across systems and scales</h2>
          </div>
          <div className="publication-list">
            {publications.map((publication) => (
              <article className="publication" key={publication.title}>
                <div className="publication-year">{publication.year}</div>
                <div>
                  <h3>{publication.title}</h3>
                  <p className="journal">{publication.journal}</p>
                  <p>{publication.description}</p>
                </div>
                <a
                  href={publication.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open publication: ${publication.title}`}
                >
                  <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section credentials" id="education" aria-labelledby="education-title">
          <div className="education-column">
            <div className="section-label">07 — Education</div>
            <h2 id="education-title">Academic formation</h2>
            <div className="credential-list">
              <article>
                <span>2017 — 2021</span>
                <h3>PhD, Food Systems</h3>
                <p>University of Reading</p>
                <small>Thesis: Lock-in mechanisms in global food systems: implications for sustainability and food security</small>
              </article>
              <article>
                <span>2018 — 2020</span>
                <h3>Quantitative & Modelling Skills in Ecology and Evolution</h3>
                <p>Imperial College London</p>
              </article>
              <article>
                <span>2017 — 2018</span>
                <h3>Interdisciplinary Food Systems Teaching and Learning</h3>
                <p>IFSTAL</p>
              </article>
              <article>
                <span>2013 — 2015</span>
                <h3>MPhil, Epidemiology & Diagnosis Methods</h3>
                <p>Federal University of Health Sciences of Porto Alegre</p>
              </article>
              <article>
                <span>2009 — 2012</span>
                <h3>BSc, Nutrition & Dietetics</h3>
                <p>Federal University of Health Sciences of Porto Alegre</p>
              </article>
            </div>
          </div>

          <div className="service-column" aria-labelledby="service-title">
            <div className="section-label">08 — Professional service</div>
            <h2 id="service-title">Academic community</h2>
            <div className="service-list">
              <article>
                <span>2017 — 2022</span>
                <h3>Postgraduate Representative</h3>
                <p>
                  Represented postgraduate researchers across researcher-development,
                  school, inclusion and wellbeing, and student-staff forums at the University of Reading.
                </p>
              </article>
              <article>
                <span>2018 — 2021</span>
                <h3>PhD Symposium Organising Committee</h3>
                <p>
                  Supported planning, programme flows, enrolment tools, chairing, and analytical process automation.
                </p>
              </article>
              <article>
                <span>2018 — 2021</span>
                <h3>STaR Mentor</h3>
                <p>
                  Mentored international postgraduate students transitioning into UK academic life and study.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="contact-orbit" aria-hidden="true"><span /></div>
          <div className="section-label section-label-light">09 — Contact</div>
          <div className="contact-layout">
            <h2 id="contact-title">Let’s make uncertainty more actionable.</h2>
            <div className="contact-copy">
              <p>
                Open to research conversations and collaborations across data science,
                AI, systemic risk, and translational decision support.
              </p>
              <a className="contact-email" href="mailto:azdornelles@gmail.com">
                azdornelles@gmail.com <span aria-hidden="true">↗</span>
              </a>
              <div className="contact-links">
                <a href="https://www.linkedin.com/in/azdornelles/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
                <a href="https://github.com/adornelles/" target="_blank" rel="noreferrer">GitHub ↗</a>
                <a href="http://lattes.cnpq.br/2912274112813579" target="_blank" rel="noreferrer">Lattes ↗</a>
                <a href={CV_PATH} download>CV ↓</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>André Zuanazzi Dornelles, PhD</p>
        <p>Data science & AI for decisions under uncertainty.</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
