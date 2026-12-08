"use client";

import { usePathname } from "next/navigation";
import WhatsAppButton from "./WhatsAppButton";
import { pageCodeFor } from "@/lib/whatsapp";

/** WhatsApp button that picks its page code from the current URL. Used in the footer. */
export default function PageWhatsAppButton(props: { label?: string; size?: "sm" | "md" }) {
  const pathname = usePathname() || "/";
  return <WhatsAppButton pageCode={pageCodeFor(pathname)} {...props} />;
}
