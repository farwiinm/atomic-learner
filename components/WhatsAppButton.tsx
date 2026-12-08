"use client";

import { MessageCircle } from "lucide-react";
import { trackWhatsAppClick, whatsappUrl } from "@/lib/whatsapp";

/** The one WhatsApp button. Use it everywhere. */
export default function WhatsAppButton({
  pageCode,
  label = "WhatsApp us",
  variant = "teal",
  full = false,
  size = "md",
  className = "",
  message,
}: {
  pageCode: string;
  label?: string;
  variant?: "teal" | "navy";
  full?: boolean;
  size?: "sm" | "md";
  className?: string;
  /** Overrides the standard message (the Book page builds one from the form). */
  message?: string;
}) {
  const look = variant === "teal" ? "bg-teal text-navy" : "bg-navy text-white";
  const pad = size === "sm" ? "px-5 py-2.5 text-[14.5px]" : "px-7 py-3.5 text-[15.5px]";
  return (
    <a
      href={whatsappUrl(pageCode, message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(pageCode)}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-150 hover:-translate-y-0.5 ${look} ${pad} ${full ? "w-full" : ""} ${className}`}
    >
      <MessageCircle size={size === "sm" ? 17 : 19} aria-hidden="true" />
      {label}
    </a>
  );
}
