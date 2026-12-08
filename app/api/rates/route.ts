import { NextResponse } from "next/server";
import { COUNTRY_CURRENCY, CURRENCIES, PEGS } from "@/lib/currency";

/**
 * Daily USD rates for the local-amount guide next to the prices, plus the currency
 * we suggest for this visitor (from the country the host reports). Nothing is stored.
 * Data: fawazahmed0 currency-api (public domain, one file a day). If it fails, the
 * page simply shows USD only.
 */
export const dynamic = "force-dynamic";

const SOURCES = [
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json",
  "https://latest.currency-api.pages.dev/v1/currencies/usd.json",
];

async function loadRates(): Promise<{ date: string; rates: Record<string, number> } | null> {
  for (const url of SOURCES) {
    try {
      const res = await fetch(url, { next: { revalidate: 43200 } }); // cached for 12 hours
      if (!res.ok) continue;
      const json = (await res.json()) as { date?: string; usd?: Record<string, number> };
      if (!json.usd) continue;
      const rates: Record<string, number> = {};
      for (const { code } of CURRENCIES) {
        const v = Number(json.usd[code.toLowerCase()]);
        if (!Number.isFinite(v) || v <= 0) continue;
        const peg = PEGS[code];
        if (peg && Math.abs(v - peg) / peg > 0.03) continue; // pegged currency far from its peg: bad data
        rates[code] = v;
      }
      if (Object.keys(rates).length >= 5) return { date: String(json.date ?? ""), rates };
    } catch {
      /* try the next source */
    }
  }
  return null;
}

export async function GET(req: Request) {
  const data = await loadRates();
  if (!data) return NextResponse.json({ ok: false }, { headers: { "Cache-Control": "no-store" } });
  const country = (req.headers.get("x-vercel-ip-country") || "").toUpperCase();
  const suggested = COUNTRY_CURRENCY[country];
  return NextResponse.json(
    { ok: true, date: data.date, rates: data.rates, suggested: suggested && data.rates[suggested] ? suggested : null },
    { headers: { "Cache-Control": "private, max-age=3600" } }
  );
}
