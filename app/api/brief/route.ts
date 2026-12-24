// Product brief from /angles. One POST in, one plain-text email to RKV out. Stores nothing and logs no personal details.
import { CONTACT } from "../../data";

export const runtime = "nodejs";

const FROM = "RKV website <briefs@mail.rkv-consulting.com>";
const FIELDS = [["url", "Product website", 300], ["company", "Company or product", 200], ["feature", "What to focus on", 400], ["email", "Contact email", 254], ["series", "Preferred series", 40]] as const;
// Tags from the link that opened the page. A missing or bad one becomes "unknown" and never stops a brief.
const TAGS = [["utm_source", "Link source"], ["utm_medium", "Link medium"], ["utm_campaign", "Link campaign"], ["utm_content", "Video tag"]] as const;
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
  const key = process.env.RESEND_API_KEY;
  if (!key) return no(503, "not configured"); // the page then opens the visitor's email app instead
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
  for (const [k, , max] of FIELDS) {
    const given = b[k];
    if (typeof given !== "string") return no(422, k);
    v[k] = given.replace(/\r\n?|[\u0085\u2028\u2029]/g, "\n").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").trim();
    if (k !== "feature") v[k] = v[k].replace(/\s+/g, " ");
    if (!v[k] || v[k].length > max) return no(422, k);
  }
  const host = website(v.url);
  if (!host) return no(422, "url");
  if (!/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]{2,}$/.test(v.email)) return no(422, "email");
  if (typeof b.id !== "string" || !UUID.test(b.id)) return no(422, "id");
  if (b.trap) return no(422, "trap"); // hidden field, filled only by bots
  if (tooMany((request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown")) return no(429, "too many");

  // The ID and tags come first, before anything typed. Later lines of a typed answer are indented, so none can pose as a label.
  const tag = (t: unknown) => (typeof t === "string" && TAG.test(t) ? t : "unknown");
  const text = [`Form ID: ${b.id}`, ...TAGS.map(([k, label]) => `${label}: ${tag(b[k])}`), ...FIELDS.map(([k, label]) => `${label}: ${v[k].replace(/\n/g, "\n  ")}`)].join("\n");
  try {
    const r = await fetch(process.env.BRIEF_TEST_URL || "https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(8000),
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json", "idempotency-key": b.id },
      body: JSON.stringify({ from: FROM, to: [CONTACT.email], reply_to: v.email, subject: `Product brief: ${host}`, text }),
    });
    const out = r.ok ? await r.json() : null;
    if (!out?.id) { console.error("brief: provider answered", r.status); return no(502, "delivery"); }
  } catch (e) {
    console.error("brief: provider unreachable", (e as Error).name);
    return no(502, "delivery");
  }
  return reply(200, { ok: true });
}
