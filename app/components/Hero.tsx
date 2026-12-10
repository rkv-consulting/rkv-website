import { BF } from "./Build";
import { bookHref } from "../data";

const BRIEF = [
  ["Owner", "Elm Street Holdings LLC · principal on file"],
  ["Property", "24 units · Tempe · built 1984"],
  ["Owned since", "2013 · 13-year hold"],
  ["Signal", "Purchase loan likely in its maturity window"],
  ["Meeting", "Thu 10:30 · on your calendar"],
];

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap" data-enter>
        <span className="hero-pill mono"><i /> For commercial real estate brokers in Phoenix</span>
        <h1 id="hero-title" className="display">
          <span className="ln">More owner meetings.</span>
          <span className="ln">Guaranteed.</span>
        </h1>
        <p className="sub">
          We put qualified property-owner meetings on your calendar. If we don&apos;t hit the agreed number in your
          first 90 days, you get 100% of your retainer back.
        </p>
        <div className="hero-ctas">
          <a className="btn btn-primary btn-xl" href={bookHref()} target="_blank" rel="noopener noreferrer">
            Get a free owner list for your submarket
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
          <a className="btn btn-ghost" href="#process">See how it works</a>
        </div>
        <p className="hero-book mono">10 owners in your submarket likely to sell or refinance · free · no pitch required</p>

        <BF size="Owner brief · example" className="stage-bf">
          <div className="card" style={{ maxWidth: 640, margin: "40px auto 0", textAlign: "left" }}>
            <div className="card-top"><span className="mono">/owner-brief</span><span className="mono">example · not a real owner</span></div>
            <table className="mini-table" style={{ marginTop: 14 }}>
              <tbody>
                {BRIEF.map(([k, v]) => (
                  <tr key={k}><td style={{ color: "var(--faint)" }}>{k}</td><td style={{ whiteSpace: "normal" }}>{v}</td></tr>
                ))}
              </tbody>
            </table>
            <p className="mono" style={{ marginTop: 14, color: "var(--muted)" }}>Every meeting arrives with a one-page brief like this.</p>
          </div>
        </BF>
      </div>
    </section>
  );
}
