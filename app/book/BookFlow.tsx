"use client";

import { useState } from "react";
import { CalEmbed } from "../angles/CalEmbed";
import styles from "../angles/angles.module.css";

const TOO_SMALL = "Under $1,000 (we can’t help you)";
const SPEND = [TOO_SMALL, "$1,000 to $5,000", "$5,000 to $20,000", "$20,000 to $50,000", "Over $50,000"];

/** Three questions, then the calendar (only for $1,000 a month or more) with the answers already in the notes. Name and email are only typed into the calendar itself. */
export function BookFlow() {
  const [notes, setNotes] = useState("");
  const [spend, setSpend] = useState("");
  const small = spend === TOO_SMALL;
  if (notes)
    return (
      <div>
        <p className={styles.sectionLede} role="status">Thanks. Pick a time that works for you.</p>
        <div className={styles.cal}>
          <CalEmbed notes={notes} />
        </div>
        <p className={styles.bookLink}>
          <a href="https://cal.com/rkvconsulting/workflow" target="_blank" rel="noopener noreferrer">Calendar not showing? Open it here</a>
        </p>
      </div>
    );
  return (
    <form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();
        if (small) return;
        const d = new FormData(e.currentTarget);
        const get = (k: string) => String(d.get(k) || "").trim();
        const from = (new URLSearchParams(window.location.search).get("from") || "").replace(/[^a-z0-9-]/gi, "").slice(0, 60);
        setNotes(`What I do: ${get("role")}\nWhat the company does: ${get("company")}\nMonthly ad spend: ${get("spend")}${from ? `\nCame from: ${from}` : ""}`);
      }}
    >
      <label>
        <span>What do you do there?</span>
        <input name="role" required maxLength={120} placeholder="Founder, head of growth, marketing lead" autoComplete="organization-title" />
      </label>
      <label>
        <span>What does your company do?</span>
        <textarea name="company" required rows={3} maxLength={400} placeholder="What you sell and who buys it" />
      </label>
      <label>
        <span>How much can you spend on ads each month?</span>
        <select name="spend" required value={spend} onChange={(e) => setSpend(e.target.value)}>
          <option value="" disabled>Choose one</option>
          {SPEND.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      {small ? (
        <p role="alert" style={{ margin: 0, padding: 16, borderLeft: "3px solid currentColor", lineHeight: 1.5 }}>
          <strong>Sorry, we can’t help you right now.</strong> We only work with companies that can spend at least $1,000 a month on ads. Please come back when you’re there.
        </p>
      ) : (
        <button className={styles.primary} type="submit">See open times</button>
      )}
    </form>
  );
}
