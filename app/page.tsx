import { BF } from "./components/Build";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Interactive";
import { LogoMark } from "./components/Logo";
import { FAQ, CONTACT, bookHref } from "./data";
import { ContactForm } from "./components/ContactForm";

const SIGNALS = ["Loans coming due", "10+ year holds", "Rising tax assessments", "Long vacancies", "Out-of-state owners", "Trusts and estates"];

function Problem() {
  return (
    <section className="sec" id="problem" aria-labelledby="problem-title">
      <div className="wrap">
        <div className="sec-head">
          <span className="mono tag">/the problem</span>
          <h2 id="problem-title" className="h2 display">Your next listing is with an owner who has never heard from you.</h2>
          <p className="lede">
            Cold calling eats your mornings, assistants turn over, and the owners worth talking to are the hardest to
            reach. Most outreach goes to a random list at a random time.
          </p>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    ["01", "/find", "We find the right owners", "County, ownership and loan records show which owners are likely to sell, refinance or lease in the next 24 months."],
    ["02", "/reach", "We reach them everywhere", "Personalized email, phone and LinkedIn at a measured pace. Our schedulers only book meetings. You run the conversation."],
    ["03", "/brief", "You show up prepared", "Every meeting lands on your calendar with a one-page brief: owner, property, purchase history, estimated loan and recent comps."],
    ["04", "/report", "You see everything", "A weekly report of conversations, meetings booked, meetings held and progress on your block."],
  ];
  return (
    <section className="sec" id="process" aria-labelledby="process-title" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sec-head">
          <span className="mono tag">/how it works · 4 steps</span>
          <h2 id="process-title" className="h2 display">How we fill your calendar</h2>
          <p className="lede">We don&apos;t call a random list. We start with owners whose public records say they are likely to move this year.</p>
        </div>
        <div className="grid2">
          {steps.map(([n, tag, t, d]) => (
            <BF as="article" className="card" size="588 × auto" key={n}>
              <div className="card-top"><span className="mono">{n}</span><span className="mono">{tag}</span></div>
              <h3>{t}</h3>
              <p>{d}</p>
            </BF>
          ))}
        </div>
        <div className="trust" style={{ paddingTop: 56 }}>
          <p className="mono">Signals we look for</p>
          <div className="tools">{SIGNALS.map((s) => <span key={s}>{s}</span>)}</div>
        </div>
      </div>
    </section>
  );
}

function Qualified() {
  return (
    <section className="sec" id="qualified" aria-labelledby="qualified-title" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <BF className="featured" size="1200 × auto">
          <span className="mono" style={{ color: "#575757" }}>/what counts</span>
          <h2 id="qualified-title" className="h2 display" style={{ margin: 0 }}>What counts as a qualified owner meeting</h2>
          <div className="timeline">
            {[
              ["01", "The owner or a decision-maker for a property that matches the criteria you set: type, size and submarket."],
              ["02", "They agreed to a meeting or call of 20 minutes or more with you."],
              ["03", "They showed up. No-shows don't count, and we replace them."],
              ["04", "They're open to talking about selling, refinancing, leasing or valuing the property in the next 24 months."],
            ].map(([t, e]) => (
              <div className="ev" key={t}><span className="mono">{t}</span><span>{e}</span></div>
            ))}
          </div>
        </BF>
      </div>
    </section>
  );
}

function Plans() {
  const tiers = [
    {
      k: "01",
      t: "Starter",
      price: "$9,500 · $950 per meeting",
      who: "Brokers and small teams",
      d: "10 qualified owner meetings in your niche and submarket, delivered within 90 days. Owner Map, outreach by email, phone and LinkedIn, a one-page brief before every meeting and a weekly report.",
      g: "Any meeting we miss is refunded",
    },
    {
      k: "02",
      t: "Growth",
      price: "$21,250 · $850 per meeting",
      who: "Brokers ready to scale",
      d: "25 qualified owner meetings within 90 days. Everything in Starter, with exclusivity in your niche and submarket.",
      g: "Any meeting we miss is refunded",
    },
    {
      k: "03",
      t: "Market Owner",
      price: "$40,000 · $800 per meeting",
      who: "Teams owning a market",
      d: "50 qualified owner meetings within 120 days across your property types and submarkets. Everything in Growth.",
      g: "Any meeting we miss is refunded",
    },
  ];
  return (
    <section className="sec" id="plans" aria-labelledby="plans-title" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sec-head">
          <span className="mono tag">/plans</span>
          <h2 id="plans-title" className="h2 display">Pay per meeting. Nothing for the ones we miss.</h2>
          <p className="lede">Prepaid meeting blocks. You keep your Owner Map. No-shows don&apos;t count and get replaced. No cut of your commission, ever. $1,500 kickoff, waived for our two founding clients.</p>
        </div>
        <div className="grid3">
          {tiers.map((x) => (
            <BF as="article" className="card tier" key={x.k} size="389 × auto">
              <div className="card-top"><span className="mono">{x.k}</span><span className="mono">{x.who}</span></div>
              <h3>{x.t}</h3>
              <p style={{ fontWeight: 600, color: "var(--ink)", margin: "0 0 8px" }}>{x.price}</p>
              <p>{x.d}</p>
              <p className="mono" style={{ marginTop: 14, color: "var(--ink)" }}>{x.g}</p>
            </BF>
          ))}
        </div>
      </div>
    </section>
  );
}

function Guarantee() {
  return (
    <section className="sec" id="guarantee" aria-labelledby="guarantee-title" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <BF className="featured" size="1200 × auto">
          <span className="mono" style={{ color: "#575757" }}>/guarantee</span>
          <blockquote id="guarantee-title">
            &ldquo;Every meeting in your block that we don&apos;t deliver by the deadline gets refunded.
            You only pay for owner meetings that actually happen.&rdquo;
          </blockquote>
          <p className="lede" style={{ maxWidth: 820 }}>
            We guarantee meetings, the part we control. Winning the listing is yours. You approve the target list and
            scripts, take the meetings we book and tell us how each one went. Full terms are in your agreement.
          </p>
          <div className="person">
            <LogoMark size={40} />
            <div><b>RKV Consulting</b><span className="mono">Phoenix, Arizona</span></div>
          </div>
        </BF>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="sec" id="faq" aria-labelledby="faq-title" style={{ paddingTop: 0 }}>
      <div className="wrap faq-grid">
        <div>
          <span className="mono tag">/faq</span>
          <h2 id="faq-title" className="h2 display">Questions, answered.</h2>
          <p className="lede" style={{ marginBottom: 20 }}>Want to talk it through? You get a person on the call.</p>
          <a className="link-arrow" href="#contact">Contact us <span>→</span></a>
        </div>
        <div className="faq">
          {FAQ.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}<span className="pm" aria-hidden="true" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Ship() {
  return (
    <section className="sec ship" id="contact" aria-labelledby="ship-title" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <BF className="ship-box" size="1200 × auto">
          <div className="ship-left">
            <span className="mono">/start</span>
            <h2 id="ship-title" className="h2 display">Get 10 owners in<br />your submarket.</h2>
            <p>Tell us your property type and submarket. We&apos;ll send 10 owners likely to sell or refinance in the next 24 months, and why each one made the list. Free, no pitch required.</p>
            <div className="hero-ctas">
              <a className="btn btn-primary" href={bookHref()} target="_blank" rel="noopener noreferrer">Get my owner list</a>
              <a className="btn btn-ghost" href={`tel:${CONTACT.tel}`}>Call {CONTACT.phone}</a>
            </div>
            <ul className="ship-contact">
              <li><span className="mono">email</span><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><span className="mono">phone</span><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></li>
            </ul>
          </div>
          <ContactForm />
        </BF>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-cta">
          <div>
            <p className="display foot-line">More owner meetings. Guaranteed.</p>
          </div>
          <div className="btns">
            <a className="btn btn-primary" href={bookHref()} target="_blank" rel="noopener noreferrer">Get a free owner list</a>
            <a className="btn btn-ghost" href="#plans">See plans</a>
          </div>
        </div>
        <div className="foot-main">
          <div>
            <a href="#top" className="logo"><LogoMark /><span>RKV <small>Consulting</small></span></a>
            <p>Qualified owner meetings for commercial real estate brokers. Pay per meeting. Any meeting we miss is refunded.</p>
          </div>
          <div>
            <h5>PROPERTY TYPES</h5>
            <ul><li>Small multifamily</li><li>Industrial and flex</li><li>Retail centers</li><li>Medical office</li></ul>
          </div>
          <div>
            <h5>COMPANY</h5>
            <ul><li><a href="#process">How it works</a></li><li><a href="#plans">Plans</a></li><li><a href="#guarantee">Guarantee</a></li><li><a href="#faq">FAQ</a></li><li><a href="/privacy">Privacy policy</a></li><li><a href="/terms">Terms</a></li></ul>
          </div>
          <div>
            <h5>CONTACT</h5>
            <ul><li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li><li><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></li><li><a href={bookHref()} target="_blank" rel="noopener noreferrer">Book a call</a></li><li>{CONTACT.address}</li></ul>
          </div>
        </div>
        <div className="wordmark" aria-hidden="true">RKV</div>
        <div className="foot-bottom">
          <span className="mono">© 2026 {CONTACT.legalName}. All rights reserved. · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></span>
        </div>
      </div>
    </footer>
  );
}

export default function Page() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="guides" aria-hidden="true" />
      <Nav />
      <main id="main">
        <Hero />
        <Problem />
        <Process />
        <Qualified />
        <Plans />
        <Guarantee />
        <Faq />
        <Ship />
      </main>
      <Footer />
    </>
  );
}
