"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { pageCodeFor, trackWhatsAppClick, whatsappUrl, WHATSAPP_TRIAL_TEXT } from "@/lib/whatsapp";

const HIDDEN_ON = ["/portal", "/diagnostic", "/plan", "/book-free-trial"];

/**
 * Round WhatsApp button, bottom right, phones only.
 * It opens WhatsApp with the trial message ready. It appears after the first screen and steps aside when a call to action
 * or the footer is on screen, so it never sits on top of a heading or another button.
 */
export default function FloatingWhatsApp() {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setBlocked(visible.size > 0);
    });
    document.querySelectorAll("[data-hide-floating]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  if (HIDDEN_ON.some((p) => pathname.startsWith(p))) return null;
  const code = pageCodeFor(pathname);
  const show = scrolled && !blocked;
  return (
    <a
      href={whatsappUrl(WHATSAPP_TRIAL_TEXT)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(code)}
      aria-label="WhatsApp us for a free trial class"
      tabIndex={show ? 0 : -1}
      className={`md:hidden fixed right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-teal text-navy shadow-lg shadow-navy/30 transition-all duration-200 ${
        show ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-3"
      }`}
      style={{ bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))" }}
    >
      <MessageCircle size={26} aria-hidden="true" />
    </a>
  );
}
