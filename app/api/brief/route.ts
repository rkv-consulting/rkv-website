// Product brief from /angles. It goes to RKV's inbox by email and to RKV's Instantly list, whichever are set up. One success is enough. Logs no personal details.
// Settings at the host: RESEND_API_KEY (sending access only) for the email. INSTANTLY_API_KEY (scope leads:create only) and INSTANTLY_LIST_ID for the list, which never emails anybody.

export const runtime = "nodejs";

const FIELDS = [["url", 300], ["company", 200], ["feature", 400], ["email", 254], ["series", 40]] as const;
// Tags from the link that opened the page. A missing or bad one becomes "unknown" and never stops a brief.
const TAGS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;
const TAG = /^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const MAX_BYTES = 8192;
const PER_HOUR = 6; // per visitor and server copy: a brake on repeats, not a full defence

const seen = new Map<string, number[]>();
function tooMany(who: string, now = Date.now()) {
  const recent = (seen.get(who) || []).filter((t) => now - t < 3_600_000);
  if (recent.length >= PER_HOUR) return true;
  if (seen.size > 5000) seen.clear();
  seen.set(who, [...recent, now]);
  return false;
}

const reply = (status: number, body: object) => Response.json(body, { status, headers: { "cache-control": "no-store" } });
const no = (status: number, error: string) => reply(status, { ok: false, error });

function website(v: string) {
  try {
    const u = new URL(/^[a-z][a-z0-9+.-]*:/i.test(v) ? v : "https://" + v);
    return /^https?:$/.test(u.protocol) && /[^.]\.[^.]/.test(u.hostname) && !u.username ? u.hostname : null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const mail = process.env.RESEND_API_KEY, key = process.env.INSTANTLY_API_KEY, list = process.env.INSTANTLY_LIST_ID;
  if (!mail && !(key && list)) return no(503, "not configured"); // the page then shows other ways to send it
  let from = "";
  try { from = new URL(request.headers.get("origin") || "").host; } catch { /* no origin */ }
  if (!from || from !== request.headers.get("host")) return no(403, "origin");
  if (!/^application\/json\b/i.test(request.headers.get("content-type") || "")) return no(415, "type");
  if (Number(request.headers.get("content-length") || 0) > MAX_BYTES) return no(413, "size");
  const raw = await request.text();
  if (new TextEncoder().encode(raw).length > MAX_BYTES) return no(413, "size");
  let b: Record<string, unknown>;
  try { b = JSON.parse(raw); } catch { return no(400, "json"); }
  if (!b || typeof b !== "object" || Array.isArray(b)) return no(400, "json");

  const v: Record<string, string> = {};
  for (const [k, max] of FIELDS) {
    const given = b[k];
    if (typeof given !== "string") return no(422, k);
    v[k] = given.replace(/\r\n?|[\u0085\u2028\u2029]/g, "\n").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").trim();
    if (k !== "feature") v[k] = v[k].replace(/\s+/g, " ");
    if (!v[k] || v[k].length > max) return no(422, k);
  }
  if (!website(v.url)) return no(422, "url");
  if (!/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]{2,}$/.test(v.email)) return no(422, "email");
  if (typeof b.id !== "string" || !UUID.test(b.id)) return no(422, "id");
  if (b.trap) return no(422, "trap"); // hidden field, filled only by bots
  if (tooMany((request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown")) return no(429, "too many");

  const tag = (t: unknown) => (typeof t === "string" && TAG.test(t) ? t : "unknown");
  const tags = Object.fromEntries(TAGS.map((k) => [k, tag(b[k])]));
  const send = async (name: string, url: string, secret: string, body: object, more: Record<string, string> = {}) => {
    try {
      const r = await fetch(url, {
        method: "POST",
        signal: AbortSignal.timeout(8000),
        headers: { authorization: `Bearer ${secret}`, "content-type": "application/json", ...more },
        body: JSON.stringify(body),
      });
      const out = r.ok ? await r.json() : null;
      if (out?.id) return true;
      console.error(`brief: ${name} answered`, r.status);
    } catch (e) {
      console.error(`brief: ${name} unreachable`, (e as Error).name);
    }
    return false;
  };
  const sent = await Promise.all([
    mail && send("email", process.env.BRIEF_TEST_MAIL_URL || "https://api.resend.com/emails", mail, {
      from: "RKV website <briefs@mail.rkv-consulting.com>", to: ["leads@rkv-consulting.com"], reply_to: v.email,
      subject: `New product brief: ${v.company}`,
      text: [`Company: ${v.company}`, `Product page: ${v.url}`, `Contact: ${v.email}`, `Series: ${v.series}`, "", v.feature, "", ...TAGS.map((k) => `${k}: ${tags[k]}`), "", "Reply to this email to answer them."].join("\n"),
    }, { "idempotency-key": b.id }),
    key && list && send("list", process.env.BRIEF_TEST_URL || "https://api.instantly.ai/api/v2/leads", key, {
      list_id: list, email: v.email, company_name: v.company, website: v.url, lt_interest_status: 1,
      custom_variables: { brief: v.feature, series: v.series, form_id: b.id, came_from: "website form", ...tags },
    }),
  ]);
  return sent.some(Boolean) ? reply(200, { ok: true }) : no(502, "delivery");
}
