"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./free-guide.module.css";

type Step = { at: number; who: "event" | "bot" | "lead"; text: string };

function buildScript(company: string): Step[] {
  const co = company.trim() || "your company";
  return [
    { at: 0, who: "event", text: "9:42 PM. A homeowner calls about a service job. Your crew is on another call and the office is closed." },
    { at: 1200, who: "event", text: "Missed call logged." },
    {
      at: 2600,
      who: "bot",
      text: `Hi, this is ${co}. Sorry we missed your call. What do you need help with, and what is the best time for us to come out or call you?`,
    },
    { at: 5200, who: "lead", text: "My AC stopped cooling. Can someone come tomorrow morning?" },
    {
      at: 7200,
      who: "bot",
      text: "Got it. Here are a few openings tomorrow morning. Pick one and it goes on the calendar.",
    },
    { at: 9200, who: "lead", text: "9:30 works." },
    { at: 10600, who: "bot", text: "Booked for 9:30 AM. A person from our team will confirm and be in touch." },
    { at: 12000, who: "event", text: "Your team sees the booked job on the calendar in the morning." },
  ];
}

/**
 * On-page simulation only. Timers update local state. No fetch, no phone field, no SMS.
 */
export function MissedCallDemo() {
  const [company, setCompany] = useState("");
  const [shown, setShown] = useState<Step[]>([]);
  const [running, setRunning] = useState(false);
  const timers = useRef<number[]>([]);

  function clear() {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }

  useEffect(() => clear, []);

  function run() {
    clear();
    setShown([]);
    setRunning(true);
    const script = buildScript(company);
    script.forEach((step, i) => {
      timers.current.push(
        window.setTimeout(() => {
          setShown((s) => [...s, step]);
          if (i === script.length - 1) setRunning(false);
        }, step.at),
      );
    });
  }

  function reset() {
    clear();
    setShown([]);
    setRunning(false);
  }

  return (
    <div className={styles.demo}>
      <div className={styles.demoBar}>
        <label>
          Your company name (shown only in this demo)
          <input
            type="text"
            value={company}
            maxLength={60}
            autoComplete="off"
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Example Air and Plumbing"
          />
        </label>
        <button className="btn btn-primary" type="button" onClick={run} disabled={running}>
          {shown.length ? "Run it again" : "Simulate a missed call"}
        </button>
        {shown.length > 0 && (
          <button className="btn btn-ghost" type="button" onClick={reset}>
            Clear
          </button>
        )}
      </div>

      <div className={styles.phone} aria-live="polite" aria-label="Simulated conversation">
        <div className={styles.phoneTag}>DEMO ONLY. Simulated. No real texts are sent.</div>
        {shown.length === 0 && <p className={styles.muted}>Press the button to watch a simulated missed call.</p>}
        {shown.map((s, i) => (
          <div
            key={i}
            className={
              s.who === "event" ? styles.evt : s.who === "bot" ? `${styles.bubble} ${styles.bot}` : `${styles.bubble} ${styles.lead}`
            }
          >
            {s.text}
          </div>
        ))}
      </div>
    </div>
  );
}
