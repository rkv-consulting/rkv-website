import type { Metadata } from "next";
import { Logo } from "../components/Logo";
import { CONTACT } from "../data";
import { CalEmbed } from "./CalEmbed";
import styles from "./audit.module.css";

export const metadata: Metadata = {
  title: "Free 30-minute revenue audit | RKV Consulting",
  description:
    "More customers. No new hires. Book a free 30-minute revenue audit with RKV Consulting and see where your leads slip.",
};

export default function AuditPage() {
  return (
    <>
      <header className="nav">
        <div className="wrap nav-in">
          <Logo />
          <a className="btn btn-ghost btn-sm" href="/">
            Back to site
          </a>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.hero}>
          <h1>More customers. No new hires.</h1>
          <p className={styles.sub}>
            Book a free 30-minute revenue audit. We map where your leads slip, put a number on it, and you keep the map
            either way.
          </p>

          <ul className={styles.points}>
            <li>
              <strong>Every lead answered in under 60 seconds</strong>
              Calls, forms and texts get a fast reply, 24/7, and good ones get booked on your calendar.
            </li>
            <li>
              <strong>Old customers and old leads brought back</strong>
              Follow-up that keeps going for months, so the ones who get ready call you.
            </li>
            <li>
              <strong>Your team stays the same</strong>
              You approve how it talks. Anything sensitive goes straight to a person on your team.
            </li>
          </ul>

          <a className={`btn ${styles.cta}`} href="#book">
            Pick a time for your free audit
          </a>
        </section>

        <section id="book" className={styles.cal}>
          <CalEmbed />
        </section>
      </main>

      <footer className={styles.foot}>
        <div className="wrap">
          {CONTACT.legalName} · <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <br />
          <a href="/privacy">Privacy policy</a>
        </div>
      </footer>
    </>
  );
}
