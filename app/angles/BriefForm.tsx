"use client";

import { useEffect, useState } from "react";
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

/** Until a form backend is connected, the form opens the visitor's email app with the brief filled in. */
export function BriefForm() {
  const [sent, setSent] = useState(false);
  const [utms, setUtms] = useState<UtmMap>({});

  useEffect(() => {
    const fromUrl = readUtmsFromSearch(window.location.search);
    const next = Object.keys(fromUrl).length > 0 ? fromUrl : loadStoredUtms();
    persistUtms(next);
    setUtms(next);
  }, []);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) || "").trim();
    const captured = Object.keys(utms).length > 0 ? utms : readUtmsFromSearch(window.location.search);
    const utmLines = UTM_KEYS.map((key) => `${key}: ${captured[key] || "(none)"}`);
    const company = get("company");
    const body = [
      `Company / product: ${company}`,
      `Feature to spotlight: ${get("feature")}`,
      `Product URL: ${get("url")}`,
      `Contact email: ${get("email")}`,
      `Preferred series: ${get("series") || "Recommend for me"}`,
      "",
      "Attribution",
      ...utmLines,
      `Landing page: ${window.location.href}`,
    ].join("\n");
    const subject = `Three video angles: ${company || "feature brief"}`;
    window.location.href = `mailto:${LEADS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate={false}>
      {UTM_KEYS.map((key) => (
        <input key={key} type="hidden" name={key} value={utms[key] || ""} />
      ))}

      <label>
        <span>Company / product name</span>
        <input name="company" required autoComplete="organization" />
      </label>

      <label>
        <span>Feature to spotlight</span>
        <textarea
          name="feature"
          required
          rows={4}
          maxLength={400}
          placeholder="One or two sentences on the feature and who it is for."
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

      <button className={styles.primary} type="submit">
        Get three video angles
      </button>
      <p className={styles.formNote} aria-live="polite">
        {sent
          ? "Your email app should open with the brief ready to send."
          : (
            <>
              Submitting opens your email app with the brief addressed to{" "}
              <span className={styles.email}>{LEADS_EMAIL}</span>.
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
