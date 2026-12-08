/**
 * Single source of truth for business facts.
 * Prices and contact details live here and nowhere else.
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://tandemlearner.com").replace(/\/$/, "");
export const BUSINESS_NAME = "Tandem Learner";

/* ---- Contact ---- */
// TODO(founder): replace with the new SIM number once it is live. Digits only, with country code.
export const WHATSAPP_NUMBER = "94775645076";
export const WHATSAPP_DISPLAY = "+94 77 564 5076";
// Enquiries go to hello@. totandemlearner@gmail.com is for bookings and is not shown on the site.
export const EMAIL = "hello@tandemlearner.com";

/* ---- Prices: USD, per 1.5-hour class. The same for every family. No discounts. ---- */
export const CLASS_LENGTH = "1.5-hour";
export const FREE_CLASS_LENGTH = "1 hour";

/** Reply promise shown on the Book form confirmation. Change it here only. */
export const REPLY_TIME = "within 24 hours";

/** Cal.com page for the free class. Shown after the form is sent, and sent by the founder in replies. */
export const BOOKING_URL = "https://cal.com/book-a-free-class/free-class-1-hour";
export const PRICES = [
  { id: "g10-11", grades: "Grade 10 and 11", exams: "IGCSE, O Level", usd: 16 },
  { id: "g12-13", grades: "Grade 12 and 13", exams: "AS and A Level, IAL", usd: 20 },
] as const;
export const usd = (n: number) => `USD ${n}`;

/* ---- Teacher: only these claims are allowed ---- */
export const TEACHER = {
  name: "Ms. Fathima",
  claims: ["7+ years of teaching", "MSc in Big Data Analytics", "BSc in Biotechnology"],
};

export const FOOTER_LINE = "Based in Colombo, Sri Lanka.";

/* ---- Pages in the menu. Subject pages appear only when published (see flags.ts). ---- */
export const MAIN_NAV = [
  { href: "/fees", label: "Fees" },
  { href: "/cambridge", label: "Cambridge" },
  { href: "/edexcel-london", label: "Edexcel (London)" },
  { href: "/resources", label: "Study guides" },
] as const;
