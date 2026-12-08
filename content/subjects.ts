import { PUBLISH_SUBJECT_PAGES } from "./flags";

/**
 * One entry per subject. A new subject needs data here, not new code.
 * 
 */
export type Subject = {
  slug: string;
  name: string;
  /** Used in headlines. */
  headlineName: string;
  /** Used in the WhatsApp message and page code. */
  code: string;
  blurb: string;
};

const LEVELS = "IGCSE, O Level, AS and A Level";

// Course lists and codes live in content/courses.ts.
export const SUBJECTS: Subject[] = [
  { slug: "maths", name: "Maths", headlineName: "Maths", code: "MATHS", blurb: `Live 1:1 Maths for ${LEVELS}, including Mechanics and Statistics.` },
  { slug: "physics", name: "Physics", headlineName: "Physics", code: "PHYSICS", blurb: `Live 1:1 Physics for ${LEVELS}.` },
  { slug: "chemistry", name: "Chemistry", headlineName: "Chemistry", code: "CHEMISTRY", blurb: `Live 1:1 Chemistry for ${LEVELS}.` },
  { slug: "biology", name: "Biology", headlineName: "Biology", code: "BIOLOGY", blurb: `Live 1:1 Biology for ${LEVELS}.` },
  { slug: "computer-science", name: "Computer Science", headlineName: "Computer Science", code: "COMPUTER-SCIENCE", blurb: `Live 1:1 Computer Science for ${LEVELS}.` },
  { slug: "ict", name: "ICT", headlineName: "ICT", code: "ICT", blurb: `Live 1:1 ICT for IGCSE and AS and A Level.` },
];

export const subjectBySlug = (slug: string) => SUBJECTS.find((s) => s.slug === slug);
export const isPublished = (slug: string) => PUBLISH_SUBJECT_PAGES.includes(slug);
export const publishedSubjects = () => SUBJECTS.filter((s) => isPublished(s.slug));
