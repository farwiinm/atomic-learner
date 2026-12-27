/** Switches for the site. Flip a value here and redeploy. */

/** Show the payment text (monthly cost table, payment FAQ). Founder approves the wording first. */
export const SHOW_PAYMENT_POLICY = false;

/** Subject pages that are live. Others are built but noindex, out of the menu and out of the sitemap. */
export const PUBLISH_SUBJECT_PAGES: string[] = ["maths", "physics", "chemistry", "biology", "computer-science", "ict"];

/** Tutor application page (/tutors). */
export const PUBLISH_TUTORS_PAGE = false;

/** Show the "Your teacher" block and the "Who teaches?" FAQ. Off: no founder credentials on the public site. */
export const SHOW_TEACHER_BLOCK = false;

/** Show claims that need the portal: learning platform access, monthly progress report. Flip when the portal launches. */
export const SHOW_PORTAL_CLAIMS = false;
