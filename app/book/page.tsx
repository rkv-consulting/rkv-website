import type { Metadata } from "next";
import { CONTACT } from "../data";
import { BookFlow } from "./BookFlow";
import styles from "../angles/angles.module.css";

const TITLE = "Book a free call | RKV Consulting";
const DESCRIPTION = "Tell us what you sell and what you spend on ads. Then pick a time for a free 30 minute call about your videos.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://rkv-consulting.com/book" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "https://rkv-consulting.com/book", siteName: "RKV Consulting", type: "website", images: [{ url: "https://rkv-consulting.com/RKV-LinkedIn.png", alt: "RKV Consulting" }] },
};

export default function BookPage() {
  return (
    <div className={styles.page}>
      <a className="skip" href="#main">Skip to content</a>
      <header className={styles.header}>
        <div className={styles.headerIn}>
          <a className={styles.brand} href="/" aria-label="RKV Consulting home">
            <img src="/vector.svg" width={89} height={32} alt="" />
            <span>Consulting</span>
          </a>
        </div>
      </header>
      <main id="main">
        <section className={styles.section} aria-labelledby="book-title">
          <div className={`${styles.wrap} ${styles.briefLayout}`}>
            <div>
              <h1 id="book-title" style={{ fontSize: "clamp(36px, 6vw, 60px)", lineHeight: 1.05, margin: 0 }}>Book a free call.</h1>
              <p className={styles.sectionLede}>
                Answer three quick questions, then pick a time. In 30 minutes we look at what you post now, choose the videos that fit, and plan what a month would look like. We work with companies that can spend at least $1,000 a month on ads.
              </p>
            </div>
            <BookFlow />
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <p>
            {CONTACT.legalName}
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
