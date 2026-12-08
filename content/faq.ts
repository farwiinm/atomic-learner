import { SHOW_PAYMENT_POLICY } from "./flags";
import { PRICES, TEACHER } from "./site";

export type FaqItem = { q: string; a: string };

const [p1, p2] = PRICES;

const ALL: (FaqItem & { paymentPolicy?: boolean })[] = [
  {
    q: "What happens in the free class?",
    a: "A free first class of 1 hour. We check where the student is on the topic, teach one real lesson and try a few exam-style questions. Within 24 hours you get a study plan. No card, no obligation.",
  },
  {
    q: "Which subjects and levels do you teach?",
    a: "Maths, Physics, Chemistry, Biology, Computer Science and ICT for IGCSE, O Level, AS and A Level, including Edexcel IAL. We don't teach English or Geography.",
  },
  {
    q: "How much does a class cost?",
    a: `USD ${p1.usd} per 1.5-hour class for ${p1.grades} (${p1.exams}). USD ${p2.usd} for ${p2.grades} (${p2.exams}). The same price for every family. The first class is free.`,
  },
  {
    q: "Is it one-to-one?",
    a: "Yes. Every class is live, one-to-one, on Google Meet, in your time zone.",
  },
  {
    q: "Who teaches?",
    // TODO(founder): update when tutors join.
    a: `${TEACHER.name} teaches. ${TEACHER.claims.join(", ")}.`,
  },
  {
    q: "Do you guarantee grades?",
    a: "No. We promise a plan, regular practice and clear reporting, with a monthly progress report for one parent.",
  },
  {
    q: "Who registers for the exam?",
    a: "Your family handles exam registration and the exam centre. We teach only.",
  },
  {
    q: "How do I pay?",
    a: "After the free class, you pay monthly in advance by bank transfer in USD (SWIFT) or by Wise. You cover any sender-side transfer fees. We send a receipt.",
    paymentPolicy: true,
  },
  {
    q: "Can I stop any time?",
    a: "Yes. Classes already held are paid. Unused prepaid classes are refunded in USD, minus the transfer fee.",
    paymentPolicy: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = ALL.filter((f) => !f.paymentPolicy || SHOW_PAYMENT_POLICY).map(({ q, a }) => ({ q, a }));
