/**
 * Local amounts shown next to the USD prices. A guide only: the price is always USD.
 * Shared by the /api/rates route (server) and the price cards (browser).
 */

export const CURRENCIES: { code: string; name: string }[] = [
  { code: "AED", name: "UAE dirham" },
  { code: "AUD", name: "Australian dollar" },
  { code: "BDT", name: "Bangladeshi taka" },
  { code: "BHD", name: "Bahraini dinar" },
  { code: "CAD", name: "Canadian dollar" },
  { code: "EUR", name: "Euro" },
  { code: "GBP", name: "British pound" },
  { code: "HKD", name: "Hong Kong dollar" },
  { code: "INR", name: "Indian rupee" },
  { code: "KES", name: "Kenyan shilling" },
  { code: "KWD", name: "Kuwaiti dinar" },
  { code: "LKR", name: "Sri Lankan rupee" },
  { code: "MYR", name: "Malaysian ringgit" },
  { code: "NGN", name: "Nigerian naira" },
  { code: "NZD", name: "New Zealand dollar" },
  { code: "OMR", name: "Omani rial" },
  { code: "PKR", name: "Pakistani rupee" },
  { code: "QAR", name: "Qatari riyal" },
  { code: "SAR", name: "Saudi riyal" },
  { code: "SGD", name: "Singapore dollar" },
  { code: "ZAR", name: "South African rand" },
];

/** Visitor country (ISO code from the host) to the currency we suggest first. Other countries get no suggestion. */
export const COUNTRY_CURRENCY: Record<string, string> = {
  AE: "AED", AU: "AUD", BD: "BDT", BH: "BHD", CA: "CAD", GB: "GBP", HK: "HKD", IN: "INR", KE: "KES",
  KW: "KWD", LK: "LKR", MY: "MYR", NG: "NGN", NZ: "NZD", OM: "OMR", PK: "PKR", QA: "QAR", SA: "SAR", SG: "SGD", ZA: "ZAR",
  AT: "EUR", BE: "EUR", CY: "EUR", DE: "EUR", EE: "EUR", ES: "EUR", FI: "EUR", FR: "EUR", GR: "EUR", HR: "EUR",
  IE: "EUR", IT: "EUR", LT: "EUR", LU: "EUR", LV: "EUR", MT: "EUR", NL: "EUR", PT: "EUR", SI: "EUR", SK: "EUR",
};

/** Currencies fixed to the dollar. A rate far from the peg means bad data, so we drop it and show USD only. */
export const PEGS: Record<string, number> = { AED: 3.6725, SAR: 3.75, QAR: 3.64, BHD: 0.376, OMR: 0.3845 };

const THREE_DECIMAL = new Set(["KWD", "OMR", "BHD"]);

/** "AED 59", "KWD 4.90", "PKR 4,410". Rounded for reading, not for accounting. */
export function formatLocal(usd: number, code: string, rate: number): string {
  let amount = usd * rate;
  const decimals = THREE_DECIMAL.has(code) ? 2 : 0;
  if (decimals === 0) amount = amount >= 1000 ? Math.round(amount / 10) * 10 : Math.round(amount);
  const number = new Intl.NumberFormat("en", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(amount);
  return `${code} ${number}`;
}
