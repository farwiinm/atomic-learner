import { CLASS_LENGTH, PRICES } from "@/content/site";

/** Price cards. USD only, same for every family. */
export default function PriceTable({ dark = false }: { dark?: boolean }) {
  const card = dark ? "bg-white/10 border-white/15 text-white" : "bg-white border-line text-navy";
  const sub = dark ? "text-white/70" : "text-muted";
  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        {PRICES.map((p) => (
          <div key={p.id} className={`rounded-xl border p-4 md:p-5 ${card}`}>
            <div className={`text-[13px] font-semibold mb-1 ${sub}`}>{p.grades}</div>
            <div className="text-[28px] md:text-[34px] font-extrabold leading-none">USD {p.usd}</div>
            <div className={`text-[13px] mt-1.5 ${sub}`}>per {CLASS_LENGTH} class</div>
          </div>
        ))}
      </div>
      <p className={`text-[13.5px] mt-3 mb-0 ${sub}`}>The same price for every family. First class free.</p>
    </div>
  );
}
