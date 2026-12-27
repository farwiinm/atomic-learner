"use client";

import { useEffect, useState } from "react";
import { CLASS_LENGTH, PRICES } from "@/content/site";
import { CURRENCIES, formatLocal } from "@/lib/currency";

type Rates = { date: string; rates: Record<string, number>; suggested: string | null };

const STORE = "tl_currency";
let pending: Promise<Rates | null> | null = null;
function loadRates(): Promise<Rates | null> {
  if (!pending) {
    pending = fetch("/api/rates")
      .then((r) => r.json())
      .then((d) => (d && d.ok && d.rates ? (d as Rates) : null))
      .catch(() => null);
  }
  return pending;
}

function niceDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

/** Price cards. The price is USD and the same for every family. A local amount shows as a guide. */
export default function PriceTable({ dark = false }: { dark?: boolean }) {
  const card = dark ? "bg-white/10 border-white/15 text-white" : "bg-white border-line text-navy";
  const sub = dark ? "text-white/70" : "text-muted";
  const [data, setData] = useState<Rates | null>(null);
  const [code, setCode] = useState(""); // "" means USD only

  useEffect(() => {
    let live = true;
    loadRates().then((d) => {
      if (!live || !d) return;
      setData(d);
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(STORE);
      } catch {
        /* storage can be blocked */
      }
      const pick = saved === "USD" ? "" : saved && d.rates[saved] ? saved : d.suggested || "";
      if (pick && d.rates[pick]) setCode(pick);
    });
    return () => {
      live = false;
    };
  }, []);

  function choose(next: string) {
    setCode(next);
    try {
      localStorage.setItem(STORE, next || "USD");
    } catch {
      /* ignore */
    }
  }

  const options = data ? CURRENCIES.filter((c) => data.rates[c.code]) : [];
  const when = data ? niceDate(data.date) : "";

  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        {PRICES.map((p) => (
          <div key={p.id} className={`rounded-xl border p-4 md:p-5 ${card}`}>
            <div className={`text-[13px] font-semibold mb-1 ${sub}`}>{p.level}</div>
            <div className="text-[28px] md:text-[34px] font-extrabold leading-none">USD {p.usd}</div>
            <div className={`text-[13px] mt-1.5 ${sub}`}>per {CLASS_LENGTH} class</div>
            {p.covers ? <div className={`text-[12.5px] mt-0.5 ${sub}`}>{p.covers}</div> : null}
            <div className="mt-1 min-h-[20px] text-[14px] font-semibold" aria-live="polite">
              {data && code ? `About ${formatLocal(p.usd, code, data.rates[code])}` : ""}
            </div>
          </div>
        ))}
      </div>
      <p className={`text-[13.5px] mt-3 mb-0 ${sub}`}>Priced in USD. The same for every family. First class free.</p>
      <div className="mt-2 min-h-[56px]">
        {options.length > 0 && (
          <>
            <label className={`flex flex-wrap items-center gap-2 text-[13.5px] ${sub}`}>
              <span>Show a local amount:</span>
              <select
                value={code}
                onChange={(e) => choose(e.target.value)}
                className={`rounded-lg border px-2 py-1 text-[13.5px] ${dark ? "border-white/25 bg-navy text-white" : "border-line bg-white text-navy"}`}
              >
                <option value="">USD only</option>
                {options.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} ({c.name})
                  </option>
                ))}
              </select>
            </label>
            {code && (
              <p className={`mt-1.5 mb-0 text-[12.5px] ${sub}`}>
                A guide at {when ? `the rate of ${when}` : "today's rate"}. Prices are in USD.
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
