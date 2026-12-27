/**
 * Campaign tags (utm_source, utm_medium, utm_campaign, utm_content).
 * Kept for the browser session on the first landing, sent with the enquiry,
 * and added to the WhatsApp click and lead events. A tracking error never blocks anything.
 */
const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;
const STORE = "tl_utm";

export type Utm = Partial<Record<(typeof KEYS)[number], string>>;

const clean = (v: string) => v.trim().replace(/[^\w\-.~ +%:/]/g, "").slice(0, 100);

/** Call once on landing. Keeps the first set of tags seen in this session. */
export function captureUtm(): void {
  try {
    if (sessionStorage.getItem(STORE)) return;
    const q = new URLSearchParams(window.location.search);
    const found: Utm = {};
    for (const k of KEYS) {
      const v = q.get(k);
      if (v && clean(v)) found[k] = clean(v);
    }
    if (Object.keys(found).length) sessionStorage.setItem(STORE, JSON.stringify(found));
  } catch {
    /* storage can be blocked */
  }
}

/** The tags saved for this session. Empty object if there are none. */
export function getUtm(): Utm {
  try {
    const raw = sessionStorage.getItem(STORE);
    if (!raw) return {};
    const data = JSON.parse(raw) as Record<string, unknown>;
    const out: Utm = {};
    for (const k of KEYS) if (typeof data[k] === "string") out[k] = clean(data[k] as string);
    return out;
  } catch {
    return {};
  }
}
