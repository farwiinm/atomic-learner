import type { ReactNode } from "react";
import { Check } from "lucide-react";
import FaqAccordion from "./FaqAccordion";
import JsonLd from "./JsonLd";
import { faqLd } from "@/lib/seo";
import BookButton from "./BookButton";
import { FAQ_ITEMS, type FaqItem } from "@/content/faq";
import { FREE_CLASS_LENGTH } from "@/content/site";

/** Light page hero (inner pages). The Home page has its own navy hero. */
export function Hero({
  eyebrow,
  h1,
  children,
  aside,
}: {
  eyebrow: string;
  h1: string;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="bg-mist pt-12 pb-12 md:pt-20 md:pb-16">
      <div className={`container-page grid gap-10 md:gap-14 items-center ${aside ? "md:grid-cols-[1.1fr_0.9fr]" : ""}`}>
        <div>
          <div className="text-[13.5px] font-semibold text-navy/70 mb-3">{eyebrow}</div>
          <h1 className="text-[32px] md:text-[46px] font-extrabold leading-[1.1] text-navy mb-5">{h1}</h1>
          {children}
        </div>
        {aside}
      </div>
    </section>
  );
}

export function Section({
  id,
  title,
  intro,
  tone = "white",
  children,
}: {
  id?: string;
  title: string;
  intro?: string;
  tone?: "white" | "mist";
  children?: ReactNode;
}) {
  return (
    <section id={id} className={`py-12 md:py-16 scroll-mt-20 ${tone === "mist" ? "bg-mist" : ""}`}>
      <div className="container-page">
        <h2 className="text-[26px] md:text-[34px] font-extrabold text-navy leading-tight mb-3 max-w-[720px]">{title}</h2>
        {intro ? <p className="text-[16.5px] text-muted mb-8 max-w-[680px]">{intro}</p> : <div className="mb-6" />}
        {children}
      </div>
    </section>
  );
}

export function Ticks({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 m-0 p-0 list-none">
      {items.map((t) => (
        <li key={t} className="flex gap-3 items-start text-[15.5px] text-ink">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-navy">
            <Check size={13} strokeWidth={3} className="text-teal" aria-hidden="true" />
          </span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className="space-y-4 text-[16.5px] text-muted leading-relaxed max-w-[720px]">{children}</div>;
}

export const STEPS: [string, string][] = [
  ["Book your free class", "Fill in a short form. Choose WhatsApp or email, and we send a link to pick your time."],
  ["Free first class", `${FREE_CLASS_LENGTH}: a topic check, one real lesson and a few exam-style questions.`],
  ["Get the plan", "A study plan lands within 24 hours of the class."],
  ["Start regular classes", "Live 1:1 on Google Meet, plus a monthly progress report for one parent."],
];

export function Steps() {
  return (
    <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 m-0 p-0 list-none">
      {STEPS.map(([title, line], i) => (
        <li key={title} className="bg-white border border-line rounded-xl p-5">
          <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-[14px] font-bold text-teal">
            {i + 1}
          </div>
          <h3 className="text-[17px] font-bold text-navy mb-1.5">{title}</h3>
          <p className="text-[14.5px] text-muted m-0">{line}</p>
        </li>
      ))}
    </ol>
  );
}

export function FaqSection({ items = FAQ_ITEMS, title = "Questions parents ask" }: { items?: FaqItem[]; title?: string }) {
  return (
    <Section id="faq" title={title}>
      <JsonLd data={faqLd(items)} />
      <FaqAccordion items={items} />
    </Section>
  );
}

export function FinalCta({ title, text, pageCode, subject, board }: { title: string; text: string; pageCode: string; subject?: string; board?: string }) {
  return (
    <section className="py-12 md:py-16" data-hide-floating>
      <div className="container-page">
        <div className="bg-navy rounded-xl px-6 md:px-10 py-12 md:py-16 text-center text-white">
          <h2 className="text-[26px] md:text-[36px] font-extrabold mb-3">{title}</h2>
          <p className="text-white/75 text-[16px] max-w-[460px] mx-auto mb-7">{text}</p>
          <BookButton pageCode={pageCode} subject={subject} board={board} label="Book your free class" />
        </div>
      </div>
    </section>
  );
}
