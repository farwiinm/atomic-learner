import type { Metadata } from "next";
import BoardPage, { type BoardContent } from "@/components/BoardPage";
import { PRICES } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Edexcel (London) Online Tutor: IGCSE and IAL | Tandem Learner",
  description:
    "Live 1:1 online Edexcel International GCSE and IAL tutoring in English. Maths, Physics, Chemistry, Biology, Computer Science, ICT. First class free.",
  path: "/edexcel-london",
});

const content: BoardContent = {
  path: "/edexcel-london",
  eyebrow: "Edexcel International GCSE and IAL",
  h1: "Edexcel (London) online tutor: IGCSE and IAL",
  intro: "Live one-to-one Edexcel classes on Google Meet, in your time zone. Your first class is free.",
  pageCode: "EDEXCEL",
  aboutTitle: "What London O/L and London A/L mean",
  about: [
    "Edexcel is the exam board of Pearson, a company based in London. Many families call its International GCSE (IGCSE) \"London O/L\" and its International Advanced Level (IAL) \"London A/L\". Students usually sit the IGCSE in Grades 10 and 11, and the IAL in Grades 12 and 13.",
    "Edexcel exams reward clear working and accurate use of subject language. A student who knows the syllabus but has not practised in the Edexcel style often loses marks they could have kept.",
  ],
  subjectsTitle: "Edexcel courses we teach",
  board: "Edexcel",
  subjectsNote: "Codes: verify with your exam centre. We confirm your child's exact course and exam session in the free first class.",
  classesTitle: "How our Edexcel classes work",
  otherTitle: "Not sure whether Edexcel is the right board?",
  otherText: "It usually depends on your school, the subjects your child wants and how they handle each exam style. We teach both boards. Read about our",
  otherLink: { href: "/cambridge", label: "Cambridge classes" },
  faqTitle: "Edexcel questions",
  faqs: [
    { q: "Do you teach Edexcel online?", a: "Yes. Every class is live and one to one on Google Meet, in your time zone." },
    { q: "Who registers my child for the exam?", a: "Your family handles exam registration and the exam centre. We teach only." },
    { q: "How much do Edexcel classes cost?", a: `USD ${PRICES[0].usd} per 1.5-hour class for ${PRICES[0].level}. USD ${PRICES[1].usd} for ${PRICES[1].level}, including AS Level. Priced in USD, the same for every family. The first class is free.` },
  ],
  ctaTitle: "Try an Edexcel class for free.",
};

export default function EdexcelPage() {
  return <BoardPage c={content} />;
}
