import { WHATSAPP_NUMBER } from "@/content/site";
import { SUBJECTS } from "@/content/subjects";

/** Pre-filled WhatsApp messages. The code at the end tells the founder which page the chat came from. */
const FIXED: Record<string, string> = {
  HOME: "Hi, I'd like a free class. [WEB-HOME]",
  FEES: "Hi, I'd like a free class. [WEB-FEES]",
  MATHS: "Hi, I'd like a free Maths class. [WEB-MATHS]",
  BOOK: "Hi, I'd like a free class. [WEB-BOOK]",
  TUTOR: "Hi, I'd like to apply to teach. [WEB-TUTOR]",
};

export function whatsappMessage(pageCode: string): string {
  if (FIXED[pageCode]) return FIXED[pageCode];
  const subject = SUBJECTS.find((s) => s.code === pageCode);
  if (subject) return `Hi, I'd like a free ${subject.name} class. [WEB-${subject.code}]`;
  return `Hi, I'd like a free class. [WEB-${pageCode}]`;
}

export function whatsappUrl(pageCode: string, customMessage?: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(customMessage ?? whatsappMessage(pageCode))}`;
}

/** Page code for a URL path, used by the menu and the floating button. */
export function pageCodeFor(pathname: string): string {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/") return "HOME";
  if (path === "/fees") return "FEES";
  if (path === "/book-free-trial") return "BOOK";
  if (path === "/edexcel-london") return "EDEXCEL";
  if (path === "/cambridge") return "CAMBRIDGE";
  if (path === "/tutors") return "TUTOR";
  const subject = SUBJECTS.find((s) => path === `/${s.slug}`);
  if (subject) return subject.code;
  return path.slice(1).split("/")[0].toUpperCase().replace(/[^A-Z0-9-]/g, "") || "HOME";
}

type Gtag = (...args: unknown[]) => void;

/** Called on every WhatsApp click. Sends a Google Analytics event if analytics is loaded. */
export function trackWhatsAppClick(pageCode: string): void {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag === "function") {
    gtag("event", "whatsapp_click", { page_code: pageCode, page_path: window.location.pathname });
  }
}
