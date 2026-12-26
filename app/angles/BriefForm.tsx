"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./angles.module.css";

const LEADS_EMAIL = "leads@rkv-consulting.com";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;
const SERIES = ["Flagship", "RKV Pixel", "RKV Builds", "Recommend for me"] as const;
const STORAGE_KEY = "rkv-angles-utm";

type UtmKey = (typeof UTM_KEYS)[number];
type UtmMap = Partial<Record<UtmKey, string>>;

function readUtmsFromSearch(search: string): UtmMap {
  const params = new URLSearchParams(search);
  const next: UtmMap = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key)?.trim();
    if (value) next[key] = value;
  }
  return next;
}

function loadStoredUtms(): UtmMap {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as UtmMap;
    const next: UtmMap = {};
    for (const key of UTM_KEYS) {
      const value = parsed[key]?.trim();
      if (value) next[key] = value;
    }
    return next;
  } catch {
    return {};
  }
}

function persistUtms(utms: UtmMap) {
  if (Object.keys(utms).length === 0) return;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(utms));
  } catch {
    /* ignore quota / private mode */
  }
}

/** Sends the brief to /api/brief. If that is not possible, it says so and offers three other ways, with the brief kept. */
export function BriefForm() {
  const [state, setState] = useState<"" | "sending" | "sent" | "mail">("");
  const id = useRef("");
  const [draft, setDraft] = useState({ subject: "", body: "" });
  const [copied, setCopied] = useState(false);
  const [utms, setUtms] = useState<UtmMap>({});

  useEffect(() => {
    const fromUrl = readUtmsFromSearch(window.location.search);
    const next = Object.keys(fromUrl).length > 0 ? fromUrl : loadStoredUtms();
    persistUtms(next);
    setUtms(next);
  }, []);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget;
    const d = new FormData(form);
    const get = (k: string) => String(d.get(k) || "").trim();
    const captured = Object.keys(utms).length > 0 ? utms : readUtmsFromSearch(window.location.search);
    const utmLines = UTM_KEYS.map((key) => `${key}: ${captured[key] || "(none)"}`);
    const company = get("company");
    const body = [
      `Company / product: ${company}`,
      `Focus: ${get("feature")}`,
      `Product URL: ${get("url")}`,
      `Contact email: ${get("email")}`,
      `Preferred series: ${get("series") || "Recommend for me"}`,
      "",
      "Attribution",
      ...utmLines,
      `Landing page: ${window.location.href}`,
    ].join("\n");
    const subject = `Three video angles: ${company || "product brief"}`;
    // A retry of the same brief keeps its ID, so it cannot arrive twice.
    id.current = id.current || crypto.randomUUID();
    setState("sending");
    let ok = false;
    try {
      const r = await fetch("/api/brief", {
        method: "POST",
        headers: { "content-type": "application/json" },
        signal: AbortSignal.timeout(12000),
        body: JSON.stringify({
          id: id.current, trap: get("website2"), company, feature: get("feature"), url: get("url"), email: get("email"),
          series: get("series") || "Recommend for me", ...captured,
        }),
      });
      ok = r.ok && (await r.json()).ok === true;
    } catch {
      /* falls back to email below */
    }
    if (ok) {
      id.current = "";
      form.reset();
      setState("sent");
      return;
    }
    setCopied(false);
    setDraft({ subject, body });
    setState("mail");
  };

  return (
    <form className={styles.form} onSubmit={onSubmit} onInput={() => { id.current = ""; if (state === "sent" || state === "mail") setState(""); }} noValidate={false}>
      <div hidden aria-hidden="true">
        <input name="website2" tabIndex={-1} autoComplete="off" />
      </div>
      {UTM_KEYS.map((key) => (
        <input key={key} type="hidden" name={key} value={utms[key] || ""} />
      ))}

      <label>
        <span>Company / product name</span>
        <input name="company" required autoComplete="organization" />
      </label>

      <label>
        <span>What should the videos focus on?</span>
        <textarea
          name="feature"
          required
          rows={4}
          maxLength={400}
          placeholder="One or two sentences on the product and who it’s for."
        />
      </label>

      <label>
        <span>Product URL</span>
        <input name="url" type="url" required inputMode="url" placeholder="https://" autoComplete="url" />
      </label>

      <label>
        <span>Contact email</span>
        <input name="email" type="email" required autoComplete="email" />
      </label>

      <label>
        <span>
          Preferred series <em>(optional)</em>
        </span>
        <select name="series" defaultValue="Recommend for me">
          {SERIES.map((series) => (
            <option key={series} value={series}>
              {series}
            </option>
          ))}
        </select>
      </label>

      <button className={styles.primary} type="submit" aria-disabled={state === "sending"}>
        {state === "sending" ? "Sending" : "Get three video angles"}
      </button>
      <p className={styles.formNote} aria-live="polite">
        {state === "sent" ? (
          "We have your brief. We’ll reply by email."
        ) : state === "mail" ? (
          <>
            <strong>Your brief has not been sent yet.</strong> Something went wrong on our side. What you wrote is still above. You can{" "}
            <a href={`mailto:${LEADS_EMAIL}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}>email it to us</a>,{" "}
            <button type="button" className={styles.textButton} onClick={() => navigator.clipboard.writeText(draft.body).then(() => setCopied(true), () => {})}>
              {copied ? "copied" : "copy it"}
            </button>{" "}
            and send it to <span className={styles.email}>{LEADS_EMAIL}</span>, or <a href="#book">book a call</a>.
          </>
        ) : (
          <>
            We use your answers to prepare the angles and reply to you. <a href="/privacy">Privacy policy</a>
          </>
        )}
      </p>
      <noscript>
        <p className={styles.formNote}>
          Email the brief to <a href={`mailto:${LEADS_EMAIL}`}>{LEADS_EMAIL}</a>.
        </p>
      </noscript>
    </form>
  );
}
