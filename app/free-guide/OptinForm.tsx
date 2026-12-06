"use client";

import { FormEvent, useState } from "react";
import { CONTACT } from "../data";
import { CONSENT_TEXT } from "./consent";
import styles from "./free-guide.module.css";

type Status = "idle" | "sending" | "done" | "error" | "unavailable";

export function OptinForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [consent, setConsent] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!consent) return;
    const form = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      const res = await fetch("/api/optin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(form.get("name") || ""),
          email: String(form.get("email") || ""),
          mobile: String(form.get("mobile") || ""),
          company: String(form.get("company") || ""),
          consent: true,
          consentText: CONSENT_TEXT,
          page: "/free-guide",
        }),
      });
      if (res.status === 503) setStatus("unavailable");
      else setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <p className={styles.ok} role="status">
        Thanks. Check your email for the guide. If it does not show up in a few minutes, look in spam or write to{" "}
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
      </p>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <label>
        Name
        <input name="name" type="text" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Company (optional)
        <input name="company" type="text" autoComplete="organization" />
      </label>
      <label>
        Mobile number for texts (optional)
        <input name="mobile" type="tel" autoComplete="tel" />
      </label>

      <label className={styles.consent}>
        <input
          type="checkbox"
          name="consent"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          required
        />
        <span>{CONSENT_TEXT}</span>
      </label>
      <p className={styles.small}>
        Consent is not a condition of anything you buy. We only text a number you enter here. See the{" "}
        <a href="/privacy">privacy policy</a>.
      </p>

      <button className="btn btn-primary" type="submit" disabled={!consent || status === "sending"}>
        {status === "sending" ? "Sending..." : "Send me the free guide"}
      </button>

      {status === "error" && (
        <p className={styles.err} role="alert">
          Something went wrong. Please try again, or write to <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
        </p>
      )}
      {status === "unavailable" && (
        <p className={styles.err} role="alert">
          Sign-up is not open yet. Please book the free audit below, or write to{" "}
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
        </p>
      )}
    </form>
  );
}
