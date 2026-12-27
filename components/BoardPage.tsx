import Link from "next/link";
import { FaqSection, FinalCta, Hero, Prose, Section, Ticks } from "./Blocks";
import CourseTable from "./CourseTable";
import PriceTable from "./PriceTable";
import JsonLd from "./JsonLd";
import BookButton from "./BookButton";
import { breadcrumbLd, serviceLd } from "@/lib/seo";
import { SHOW_PORTAL_CLAIMS } from "@/content/flags";
import type { FaqItem } from "@/content/faq";
import { coursesForBoard, type Board } from "@/content/courses";

export type BoardContent = {
  path: string;
  eyebrow: string;
  h1: string;
  intro: string;
  pageCode: string;
  aboutTitle: string;
  about: string[];
  subjectsTitle: string;
  board: Board;
  subjectsNote: string;
  classesTitle: string;
  otherTitle: string;
  otherText: string;
  otherLink: { href: string; label: string };
  faqTitle: string;
  faqs: FaqItem[];
  ctaTitle: string;
};

/** Shared layout for the Cambridge and Edexcel pages. */
export default function BoardPage({ c }: { c: BoardContent }) {
  return (
    <main>
      <JsonLd
        data={[
          breadcrumbLd([{ name: c.board === "Cambridge" ? "Cambridge" : "Edexcel (London)", path: c.path }]),
          serviceLd({ name: `${c.board} online tutoring`, description: c.intro, path: c.path }),
        ]}
      />
      <Hero eyebrow={c.eyebrow} h1={c.h1} aside={<PriceTable />}>
        <p className="text-[18px] text-muted max-w-[520px] mb-7">{c.intro}</p>
        <BookButton pageCode={c.pageCode} board={c.board} label="Book your free class" />
      </Hero>

      <Section id="about" title={c.aboutTitle}>
        <Prose>
          {c.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Prose>
      </Section>

      <Section id="subjects" tone="mist" title={c.subjectsTitle}>
        <div className="space-y-8">
          {coursesForBoard(c.board).map((g) => (
            <div key={g.slug}>
              <h3 className="text-[18px] font-bold text-navy mb-3">{g.label}</h3>
              <CourseTable courses={g.courses} />
            </div>
          ))}
          <p className="text-[14.5px] text-muted m-0 max-w-[720px]">{c.subjectsNote}</p>
        </div>
      </Section>

      <Section id="how-classes-work" title={c.classesTitle}>
        <div className="max-w-[760px]">
          <Ticks
            items={[
              "Every class is live and one to one.",
              "A free 1-hour trial class before you pay.",
              "Exam-style practice questions on the topic.",
              ...(SHOW_PORTAL_CLAIMS ? ["Free access to our learning platform.", "A monthly progress report for one parent."] : []),
            ]}
          />
        </div>
      </Section>

      <Section id="other-board" tone="mist" title={c.otherTitle}>
        <Prose>
          <p>
            {c.otherText}{" "}
            <Link href={c.otherLink.href} className="underline text-navy">
              {c.otherLink.label}
            </Link>
            .
          </p>
        </Prose>
      </Section>

      <FaqSection items={c.faqs} title={c.faqTitle} />

      <FinalCta title={c.ctaTitle} text="Fill in a short form. We reply by WhatsApp or email with a link to pick a time. No card, no obligation." pageCode={c.pageCode} board={c.board} />
    </main>
  );
}
