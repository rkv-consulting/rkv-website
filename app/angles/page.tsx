import type { Metadata } from "next";
import { CONTACT } from "../data";
import { BriefForm } from "./BriefForm";
import { CalEmbed } from "./CalEmbed";
import styles from "./angles.module.css";

const TITLE = "Get three video angles | RKV Consulting";
const DESCRIPTION =
  "We turn software features into short videos. Bring us one feature. RKV Consulting LLC sends three video angles: Problem, Demo, and Outcome.";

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
    body: "Open on the job the feature is meant to fix, in the buyer’s language, so the clip earns the next few seconds.",
  },
  {
    n: "02",
    title: "Demo",
    body: "Show the feature doing the work on screen. One action, one result, no extra product tour.",
  },
  {
    n: "03",
    title: "Outcome",
    body: "Close on what changes after the feature runs: the finished state a buyer can recognize.",
  },
];

const SERIES = [
  {
    k: "Flagship",
    name: "RKV Consulting",
    body: "Premium marketing portfolio. Clean product films for launches, sales pages, and founder-led distribution.",
  },
  {
    k: "Series",
    name: "RKV Pixel",
    body: "Pixelated animated stories. Short narrative clips that explain a feature without a talking head.",
  },
  {
    k: "Series",
    name: "RKV Builds",
    body: "Coding and product demonstrations. Screen-led videos that show how the feature is built and used.",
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
              Faceless startup marketing studio
            </p>
            <h1 id="angles-title">We turn software features into short videos. Bring us one feature.</h1>
            <p className={styles.lede}>
              Send one feature. We return three video angles you can shoot or we can produce across the RKV series.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primary} href="#brief">
                Get three video angles
              </a>
              <a className={styles.ghost} href="#book">
                Prefer a quick walkthrough?
              </a>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="output-title">
          <div className={styles.wrap}>
            <p className={styles.kicker}>The three-angle output</p>
            <h2 id="output-title">Problem, Demo, Outcome.</h2>
            <p className={styles.sectionLede}>
              Every brief comes back as three short-video angles for the same feature. You pick the one that fits the channel, or we recommend a series.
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
            <h2 id="series-title">One studio. Three ways to show the feature.</h2>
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
              <p className={styles.kicker}>Feature brief</p>
              <h2 id="brief-title">Bring us one feature.</h2>
              <p className={styles.sectionLede}>
                Tell us the product, the feature, and where to see it. We reply with three video angles. Keep confidential records out of the form.
              </p>
            </div>
            <BriefForm />
          </div>
        </section>

        <section className={styles.section} id="book" aria-labelledby="book-title">
          <div className={styles.wrap}>
            <p className={styles.kicker}>Walkthrough</p>
            <h2 id="book-title">Prefer a quick walkthrough? Book a workflow consultation.</h2>
            <p className={styles.sectionLede}>
              If you would rather talk through the feature live, pick a time. The same studio runs the call.
            </p>
            <p className={styles.bookLink}>
              <a href="https://cal.com/rkvconsulting/workflow" target="_blank" rel="noopener noreferrer">
                Open the workflow consultation on Cal.com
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
            {CONTACT.legalName} · Faceless startup marketing studio
            <br />
            <a href="mailto:leads@rkv-consulting.com">leads@rkv-consulting.com</a>
            {" · "}
            <a href="/privacy">Privacy policy</a>
            {" · "}
            <a href="/">rkv-consulting.com</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
