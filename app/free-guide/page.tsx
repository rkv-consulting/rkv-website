import type { Metadata } from "next";
import { Logo } from "../components/Logo";
import { CONTACT } from "../data";
import { CalEmbed } from "../audit/CalEmbed";
import { OptinForm } from "./OptinForm";
import { MissedCallDemo } from "./MissedCallDemo";
import styles from "./free-guide.module.css";

export const metadata: Metadata = {
  title: "Free guide for HVAC, plumbing and roofing: stop losing missed calls | RKV Consulting",
  description:
    "Free BOTS guide for Phoenix HVAC, plumbing and roofing companies: reply to every missed call and new lead within a minute, even after hours. See a simulated missed-call text-back, or book a free 30-minute audit.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Free guide for HVAC, plumbing and roofing: stop losing missed calls | RKV Consulting",
    description:
      "Free BOTS guide for Phoenix HVAC, plumbing and roofing companies. Simulated missed-call text-back, or a free 30-minute audit.",
  },
};

export default function FreeGuidePage() {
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
          <h1>The customer you do not call back is the one who calls the next company.</h1>
          <p className={styles.sub}>
            For HVAC, plumbing and roofing companies: get the free BOTS guide on replying to every missed call
            and new lead within a minute, even after hours and while your crew is on a job. Or try the demo below
            to see what a missed-call text-back looks like.
          </p>
          <div className={styles.heroCtas}>
            <a className="btn btn-primary" href="#guide">
              Send me the free guide
            </a>
            <a className="btn btn-ghost" href="#demo">
              See the missed-call demo
            </a>
          </div>
        </section>

        <section id="guide" className={styles.card}>
          <h2>Get the free BOTS guide</h2>
          <p className={styles.muted}>
            Enter your email and we will send it to you. No payment, no card.
          </p>
          <OptinForm />
        </section>

        <section id="demo" className={styles.card}>
          <h2>Missed-call text-back (demo)</h2>
          <p className={styles.muted}>
            This is a simulation that runs on this page only. No call is placed and no text message is sent to
            anyone. Timings are illustrative, not results from a client.
          </p>
          <MissedCallDemo />
        </section>

        <section id="book" className={styles.card}>
          <h2>Want it mapped for your business? Book a free audit.</h2>
          <p className={styles.muted}>
            A free 30-minute call with Kishan Ramnath. We look at where your calls and leads slip and put a number on it with
            your figures. You keep the map either way.
          </p>
          <CalEmbed />
          <p className={styles.small}>
            Prefer the direct link? <a href="https://cal.com/rkvconsulting/audit">cal.com/rkvconsulting/audit</a>
          </p>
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
