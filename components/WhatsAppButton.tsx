"use client";

import { MessageCircle } from "lucide-react";
import { trackWhatsAppClick, whatsappUrl } from "@/lib/whatsapp";

/** Opens a WhatsApp chat directly. Only the tutor page uses it. Families use BookButton. */
export default function WhatsAppButton({ pageCode, message, label }: { pageCode: string; message: string; label: string }) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(pageCode)}
      className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal px-7 py-3.5 text-[15.5px] font-semibold text-navy transition-all duration-150 hover:-translate-y-0.5"
    >
      <MessageCircle size={19} aria-hidden="true" />
      {label}
    </a>
  );
}
