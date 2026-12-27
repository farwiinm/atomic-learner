import type { Metadata } from "next";
import Link from "next/link";
import { FaqSection, FinalCta, Hero, Section, Steps } from "./Blocks";
import PriceTable from "./PriceTable";
import CourseTable from "./CourseTable";
import BookButton from "./BookButton";
import WhatsAppLine from "./WhatsAppLine";
import { FAQ_ITEMS } from "@/content/faq";
import JsonLd from "./JsonLd";
import { breadcrumbLd, pageMeta, serviceLd } from "@/lib/seo";
import { COURSES } from "@/content/courses";
import { isPublished, subjectBySlug, type Subject } from "@/content/subjects";

/** Metadata for a subject page. Unpublished pages are noindex until listed in PUBLISH_SUBJECT_PAGES. */
export function subjectMetadata(slug: string): Metadata {
  const s = subjectBySlug(slug)!;
  return pageMeta({
    title: `${s.headlineName} Online Tutor: Cambridge and Edexcel | Tandem Learner`,
    description: `Live 1:1 online ${s.name} tutoring for Cambridge and Edexcel students: IGCSE, O Level, AS and A Level. Your first class is free.`,
    path: `/${s.slug}`,
    noindex: !isPublished(slug),
  });
}

export default function SubjectPage({ subject }: { subject: Subject }) {
  const code = subject.code;
  return (
    <main>
      <JsonLd
        data={[
          breadcrumbLd([{ name: subject.name, path: `/${subject.slug}` }]),
          serviceLd({ name: `${subject.name} online tutoring`, description: subject.blurb, path: `/${subject.slug}` }),
        ]}
      />
      <Hero eyebrow={`${subject.name} for IGCSE, O Level, AS and A Level`} h1={`${subject.headlineName} online tutor. Live 1:1. First class free.`} aside={<PriceTable />}>
        <p className="text-[18px] text-muted max-w-[520px] mb-7">
          {subject.blurb} Cambridge and Edexcel. In your time zone.
        </p>
        <BookButton pageCode={code} subject={subject.name} label="Book your free class" />
        <WhatsAppLine pageCode={code} />
      </Hero>

      <Section id="courses" title={`Which ${subject.name} course?`} intro="We teach the course your child will sit.">
        <div className="space-y-4">
          <CourseTable courses={COURSES[subject.slug] ?? []} showBoard />
          <p className="text-[14.5px] text-muted m-0 max-w-[720px]">
            Check the exact code with your exam centre. We confirm the course in the free first class. Read more about{" "}
            <Link href="/cambridge" className="underline text-navy">Cambridge</Link> and{" "}
            <Link href="/edexcel-london" className="underline text-navy">Edexcel (London)</Link>.
          </p>
        </div>
      </Section>

      <Section id="how-it-works" tone="mist" title="How it works">
        <Steps />
      </Section>

      <FaqSection items={FAQ_ITEMS} />

      <FinalCta title={`Try a ${subject.name} class for free.`} text="Fill in a short form. We reply by WhatsApp or email with a link to pick a time." pageCode={code} subject={subject.name} />
    </main>
  );
}
