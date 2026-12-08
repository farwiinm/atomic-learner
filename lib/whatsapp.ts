import { WHATSAPP_NUMBER } from "@/content/site";
import { SUBJECTS } from "@/content/subjects";

/** wa.me link with a ready-made message. Used by the Book form and the tutor page only. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Page code for a URL path. It travels in the link to the Book page, never in the WhatsApp text. */
export function pageCodeFor(pathname: string): string {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/") return "HOME";
  if (path === "/fees") return "FEES";
  if (path === "/book-free-trial") return "BOOK";
  if (path === "/tutors") return "TUTOR";
  if (path === "/edexcel-london") return "EDEXCEL";
  if (path === "/cambridge") return "CAMBRIDGE";
  const subject = SUBJECTS.find((s) => path === `/${s.slug}`);
  if (subject) return subject.code;
  return path.slice(1).split("/")[0].toUpperCase().replace(/[^A-Z0-9-]/g, "") || "HOME";
}

/** Link to the Book page that remembers which page the visitor came from. */
export function bookHref(pageCode: string, opts: { subject?: string; board?: string } = {}): string {
  const q = new URLSearchParams({ from: pageCode });
  if (opts.subject) q.set("subject", opts.subject);
  if (opts.board) q.set("board", opts.board);
  return `/book-free-trial?${q.toString()}`;
}

type Gtag = (...args: unknown[]) => void;
function send(name: string, params: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag === "function") gtag("event", name, { ...params, page_path: window.location.pathname });
}

/** A visitor clicked a "Book a free class" button. */
export function trackCtaClick(pageCode: string): void {
  send("cta_click", { page_code: pageCode });
}

/** A visitor sent the Book form and it saved. This is the real enquiry (GA4 "generate_lead"). */
export function trackEnquiry(pageCode: string, replyBy: "whatsapp" | "email"): void {
  send("generate_lead", { page_code: pageCode, reply_by: replyBy });
}

/** A visitor tapped "Book here" on the confirmation page to pick a class time themselves. */
export function trackBookingLinkClick(pageCode: string): void {
  send("booking_link_click", { page_code: pageCode });
}

/** A visitor tapped the optional "Message us on WhatsApp now" button after sending the form. */
export function trackWhatsAppClick(pageCode: string): void {
  send("whatsapp_click", { page_code: pageCode });
}
