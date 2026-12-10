import type { Metadata } from "next";
import { Logo } from "../components/Logo";
import { CONTACT } from "../data";
import { CalEmbed } from "./CalEmbed";
import styles from "./audit.module.css";

export const metadata: Metadata = {
  title: "Free owner list for your submarket | RKV Consulting",
  description:
    "Get 10 owners in your submarket who are likely to sell or refinance in the next 24 months. Free, from RKV Consulting.",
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
          <h1>Get 10 owners in your submarket.</h1>
          <p className={styles.sub}>
            Pick a time and tell us your property type and submarket. We&apos;ll walk you through 10 owners likely to
            sell or refinance in the next 24 months, and why each one made the list. It&apos;s yours to keep either way.
          </p>

          <ul className={styles.points}>
            <li>
              <strong>Owners flagged from public records</strong>
              Loans likely coming due, long holds, rising assessments and vacancies, matched to your criteria.
            </li>
            <li>
              <strong>A one-page brief on each owner</strong>
              Property, purchase history and the signal that put them on the list.
            </li>
            <li>
              <strong>No pitch required</strong>
              If you like the list, we&apos;ll show you how we turn owners like these into meetings, guaranteed.
            </li>
          </ul>

          <a className={`btn ${styles.cta}`} href="#book">
            Pick a time for your free owner list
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
