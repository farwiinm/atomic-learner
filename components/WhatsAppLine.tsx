"use client";

import { trackWhatsAppClick, whatsappUrl, WHATSAPP_TRIAL_TEXT } from "@/lib/whatsapp";

/** Small second option under the main button: open WhatsApp with the trial message ready. */
export default function WhatsAppLine({ pageCode, dark = false }: { pageCode: string; dark?: boolean }) {
  return (
    <p data-hide-floating className={`mt-3 mb-0 text-[15px] ${dark ? "text-white/80" : "text-muted"}`}>
      Or{" "}
      <a
        href={whatsappUrl(WHATSAPP_TRIAL_TEXT)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick(pageCode)}
        className={`font-semibold underline underline-offset-2 ${dark ? "text-white" : "text-navy"}`}
      >
        WhatsApp us
      </a>{" "}
      your subject and exam date.
    </p>
  );
}
