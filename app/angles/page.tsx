import type { Metadata } from "next";
import { CONTACT } from "../data";
import { BriefForm } from "./BriefForm";
import { CalEmbed } from "./CalEmbed";
import styles from "./angles.module.css";

const TITLE = "Get three video angles | RKV Consulting";
const DESCRIPTION =
  "Send us one product. RKV Consulting sends back three video angles: Problem, Demo and Outcome.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://rkv-consulting.com/angles" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://rkv-consulting.com/angles",
    siteName: "RKV Consulting",
    type: "website",
    images: [{ url: "https://rkv-consulting.com/RKV-LinkedIn.png", alt: "RKV Consulting" }],
  },
};

const ANGLES = [
  {
    n: "01",
    title: "Problem",
    body: "Open on something the viewer is tired of dealing with, in words they’d use themselves.",
  },
  {
    n: "02",
    title: "Demo",
    body: "Show the product doing its job. One action, one result.",
  },
  {
    n: "03",
    title: "Outcome",
    body: "Start with life after the problem is gone, then show how they got there.",
  },
];

const SERIES = [
  {
    k: "Flagship",
    name: "RKV Consulting",
    body: "AI creators, faceless videos and clipping, run as a monthly campaign.",
  },
  {
    k: "Series",
    name: "RKV Pixel",
    body: "Pixel cartoons with original characters. Short stories that explain your product.",
  },
  {
    k: "Series",
    name: "RKV Builds",
    body: "Product and app demos. We show how it works on the real screen.",
  },
];

export default function AnglesPage() {
  return (
    <div className={styles.page}>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className={styles.header}>
        <div className={styles.headerIn}>
          <a className={styles.brand} href="/" aria-label="RKV Consulting home">
            <img src="/vector.svg" width={89} height={32} alt="" />
            <span>Consulting</span>
          </a>
          <a className={styles.headerCta} href="#brief">
            Get three video angles
          </a>
        </div>
      </header>

      <main id="main">
        <section className={styles.hero} aria-labelledby="angles-title">
          <div className={styles.wrap}>
            <p className={styles.kicker}>
              <span className={styles.pixels} aria-hidden="true">
                <i /><i /><i /><i /><i /><i /><i /><i /><i />
              </span>
              AI UGC, faceless videos and clipping
            </p>
            <h1 id="angles-title">Send us one product. Get three video angles.</h1>
            <p className={styles.lede}>
              Tell us what you want people to see. We’ll come back with three ways to open the video, and what we’d make for each.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primary} href="#brief">
                Get three video angles
              </a>
              <a className={styles.ghost} href="#book">
                Rather talk it through?
              </a>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="output-title">
          <div className={styles.wrap}>
            <p className={styles.kicker}>The three-angle output</p>
            <h2 id="output-title">Problem, Demo, Outcome.</h2>
            <p className={styles.sectionLede}>
              You get all three for the same product. Pick a favorite, or let us test them against each other.
            </p>
            <ol className={styles.angleGrid}>
              {ANGLES.map((angle) => (
                <li key={angle.n} className={styles.card}>
                  <span className={styles.cardIndex}>{angle.n}</span>
                  <h3>{angle.title}</h3>
                  <p>{angle.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="series-title">
          <div className={styles.wrap}>
            <p className={styles.kicker}>Three recurring series</p>
            <h2 id="series-title">One team. Three ways to tell it.</h2>
            <p className={styles.sectionLede}>
              RKV Consulting, RKV Pixel, and RKV Builds are operated by {CONTACT.legalName}. Choose a series on the brief, or ask us to recommend one.
            </p>
            <ul className={styles.seriesGrid}>
              {SERIES.map((series) => (
                <li key={series.name} className={styles.card}>
                  <span className={styles.cardIndex}>{series.k}</span>
                  <h3>{series.name}</h3>
                  <p>{series.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.section} id="brief" aria-labelledby="brief-title">
          <div className={`${styles.wrap} ${styles.briefLayout}`}>
            <div>
              <p className={styles.kicker}>Your product</p>
              <h2 id="brief-title">Send us one product.</h2>
              <p className={styles.sectionLede}>
                Tell us what it is, what to focus on and where to see it. We’ll reply with three video angles. Please leave out anything confidential.
              </p>
            </div>
            <BriefForm />
          </div>
        </section>

        <section className={styles.section} id="book" aria-labelledby="book-title">
          <div className={styles.wrap}>
            <p className={styles.kicker}>Call</p>
            <h2 id="book-title">Rather talk it through?</h2>
            <p className={styles.sectionLede}>
              Pick a time and bring one product. We’ll talk about who you want to reach and what to make first.
            </p>
            <p className={styles.bookLink}>
              <a href="https://cal.com/rkvconsulting/workflow" target="_blank" rel="noopener noreferrer">
                Book a call on Cal.com
              </a>
            </p>
            <div className={styles.cal}>
              <CalEmbed />
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <p>
            {CONTACT.legalName} · AI UGC, faceless videos and clipping
            <br />
            <a href="mailto:leads@rkv-consulting.com">leads@rkv-consulting.com</a>
            {" · "}
            <a href="/privacy">Privacy policy</a>
            {" · "}
            <a href="/terms">Terms</a>
            {" · "}
            <a href="/">rkv-consulting.com</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
