import { BUSINESS_NAME } from "@/content/site";

/** Two-ring mark from app/icon.svg, plus the name. `dark` is for navy backgrounds. */
export default function Logo({ dark = false }: { dark?: boolean }) {
  const ring1 = dark ? "#FFFFFF" : "#0B1E3C";
  const ring2 = dark ? "#61D3CB" : "#0B7A75";
  const text = dark ? "text-white" : "text-navy";
  return (
    <span className={`inline-flex items-center gap-2.5 font-bold text-[19px] ${text}`}>
      <svg width="32" height="32" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="22" cy="38" r="17" fill="none" stroke={ring1} strokeWidth="6" />
        <circle cx="42" cy="26" r="13" fill="none" stroke={ring2} strokeWidth="6" />
      </svg>
      {BUSINESS_NAME}
    </span>
  );
}
