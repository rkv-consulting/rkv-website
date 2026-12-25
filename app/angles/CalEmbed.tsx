"use client";

import { useEffect } from "react";

type CalGlobal = ((...args: unknown[]) => void) & {
  ns: Record<string, CalGlobal>;
  loaded?: boolean;
  q?: unknown[];
};

export function CalEmbed({ notes }: { notes?: string }) {
  useEffect(() => {
    const w = window as Window & { Cal?: CalGlobal };

    (function (C: Window & { Cal?: CalGlobal }, A: string, L: string) {
      const p = (a: CalGlobal, ar: unknown) => {
        a.q = a.q || [];
        a.q.push(ar);
      };
      const d = C.document;
      C.Cal =
        C.Cal ||
        (function Cal(...ar: unknown[]) {
          const cal = C.Cal as CalGlobal;
          if (!cal.loaded) {
            cal.ns = cal.ns || {};
            cal.q = cal.q || [];
            d.head.appendChild(d.createElement("script")).src = A;
            cal.loaded = true;
          }
          if (ar[0] === L) {
            const api = function api(...inner: unknown[]) {
              p(api as unknown as CalGlobal, inner);
            } as unknown as CalGlobal;
            const namespace = ar[1];
            api.q = api.q || [];
            if (typeof namespace === "string") {
              cal.ns[namespace] = cal.ns[namespace] || api;
              p(cal.ns[namespace], ar);
              p(cal, ["initNamespace", namespace]);
            } else {
              p(cal, ar);
            }
            return;
          }
          p(cal, ar);
        } as CalGlobal);
    })(w, "https://app.cal.com/embed/embed.js", "init");

    const Cal = w.Cal as CalGlobal;
    Cal("init", "angles", { origin: "https://app.cal.com" });
    Cal.ns.angles("inline", {
      elementOrSelector: "#angles-cal-inline",
      config: { layout: "month_view", ...(notes ? { notes } : {}) },
      calLink: "rkvconsulting/workflow",
    });
    Cal.ns.angles("ui", { hideEventTypeDetails: false, layout: "month_view" });
  }, [notes]);

  return (
    <>
      <div id="angles-cal-inline" style={{ width: "100%", minHeight: 640, overflow: "auto" }} />
      <noscript>
        <p style={{ padding: 16 }}>
          <a href="https://cal.com/rkvconsulting/workflow">Book a call on Cal.com</a>
        </p>
      </noscript>
    </>
  );
}
