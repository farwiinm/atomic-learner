/**
 * Single source of truth for business facts.
 * Prices and contact details live here and nowhere else.
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://tandemlearner.com").replace(/\/$/, "");
export const BUSINESS_NAME = "Tandem Learner";

/* ---- Contact ---- */
// Digits only, with country code.
export const WHATSAPP_NUMBER = "94768934976";
export const WHATSAPP_DISPLAY = "+94 76 893 4976";
// Enquiries go to hello@. totandemlearner@gmail.com is for bookings and is not shown on the site.
export const EMAIL = "hello@tandemlearner.com";

/* ---- Prices: USD, per 1.5-hour class. The same for every family. No discounts. ---- */
export const CLASS_LENGTH = "1.5-hour";
export const FREE_CLASS_LENGTH = "1 hour";

/** Reply promise shown on the Book form confirmation. Change it here only. */
export const REPLY_TIME = "within 24 hours";

/** Cal.com page for the free class. Shown after the form is sent, and sent by the founder in replies. */
export const BOOKING_URL = "https://cal.com/book-a-free-class/free-class-1-hour";
/**
 * Priced by level, not by grade.
 * TODO(founder): does AS Level take the A Level price? Until you answer, AS is shown under the A Level card.
 */
export const PRICES = [
  { id: "o-igcse", level: "O Level and IGCSE", covers: "", usd: 11 },
  { id: "a-ial", level: "A Level and IAL", covers: "Includes AS Level", usd: 14 },
] as const;
export const usd = (n: number) => `USD ${n}`;

/* ---- Teacher block: hidden while SHOW_TEACHER_BLOCK is false (content/flags.ts) ---- */
// TODO(founder): wording for tutors once the qualification checks are done.
export const TEACHER = {
  name: "Ms. Fathima",
  claims: ["7+ years of teaching", "MSc in Big Data Analytics", "BSc in Biotechnology"],
};

/* ---- Social profiles. Facebook is left out until the Page URL is supplied. ---- */
// TODO(founder): add the Facebook Page URL here when you have it.
export const SOCIAL_LINKS = [
  { name: "Instagram", url: "https://instagram.com/tandemlearner" },
  { name: "TikTok", url: "https://www.tiktok.com/@tandem.learner" },
] as const;
export const FOOTER_LINE = "Based in Colombo, Sri Lanka.";

/* ---- Pages in the menu. Subject pages appear only when published (see flags.ts). ---- */
export const MAIN_NAV = [
  { href: "/fees", label: "Fees" },
  { href: "/cambridge", label: "Cambridge" },
  { href: "/edexcel-london", label: "Edexcel (London)" },
  { href: "/resources", label: "Study guides" },
] as const;
