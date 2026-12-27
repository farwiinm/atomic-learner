import type { Metadata } from "next";
import BoardPage, { type BoardContent } from "@/components/BoardPage";
import { PRICES } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Cambridge Online Tutor: IGCSE, O Level, AS and A Level | Tandem Learner",
  description:
    "Live 1:1 online Cambridge IGCSE, O Level, AS and A Level tutoring in English. Maths, Physics, Chemistry, Biology, Computer Science, ICT. First class free.",
  path: "/cambridge",
});

const content: BoardContent = {
  path: "/cambridge",
  eyebrow: "Cambridge O Level, IGCSE and A Level",
  h1: "Cambridge online tutor: O Level, IGCSE and A Level",
  intro: "Live one-to-one Cambridge classes on Google Meet, in your time zone. Your first class is free.",
  pageCode: "CAMBRIDGE",
  aboutTitle: "Cambridge O Level, IGCSE and A Level",
  about: [
    "Cambridge qualifications are set by Cambridge University Press & Assessment. Students usually sit O Level or IGCSE in Grades 10 and 11, and AS and A Level in Grades 12 and 13.",
    "Cambridge papers have their own structure, command words and mark schemes. Practising the right style of question matters as much as knowing the content, and it is where focused practice helps most.",
  ],
  subjectsTitle: "Cambridge courses we teach",
  board: "Cambridge",
  subjectsNote: "Codes: verify with your exam centre. We confirm your child's exact course and exam session in the free first class.",
  classesTitle: "How our Cambridge classes work",
  otherTitle: "Cambridge or Edexcel?",
  otherText: "Check which board your school or exam centre offers, then think about your child's subjects and exam style. We teach both. Read about our",
  otherLink: { href: "/edexcel-london", label: "Edexcel (London) classes" },
  faqTitle: "Cambridge questions",
  faqs: [
    { q: "Which Cambridge qualifications do you teach?", a: "Cambridge IGCSE and O Level, plus AS and A Level. Maths, Physics, Chemistry, Biology, Computer Science and ICT." },
    { q: "What is the difference between London O/L and Cambridge O Level?", a: "London O/L is a common name for the Edexcel International GCSE. Cambridge O Level is a separate qualification. The content, paper structure and mark schemes differ, so a student should prepare for the board they will sit." },
    { q: "How much do Cambridge classes cost?", a: `USD ${PRICES[0].usd} per 1.5-hour class for ${PRICES[0].level}. USD ${PRICES[1].usd} for ${PRICES[1].level}, including AS Level. Priced in USD, the same for every family. The first class is free.` },
  ],
  ctaTitle: "Try a Cambridge class for free.",
};

export default function CambridgePage() {
  return <BoardPage c={content} />;
}
