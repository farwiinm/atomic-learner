import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { FaqSection, FinalCta, Section, Steps, Ticks } from "@/components/Blocks";
import PriceTable from "@/components/PriceTable";
import BookButton from "@/components/BookButton";
import WhatsAppLine from "@/components/WhatsAppLine";
import { SHOW_PORTAL_CLAIMS, SHOW_TEACHER_BLOCK } from "@/content/flags";
import { TEACHER } from "@/content/site";
import { SUBJECTS, isPublished } from "@/content/subjects";

/** Lead subjects first and largest. The rest sit under "More subjects". */
const LEAD = ["chemistry", "biology", "maths"];
const leadSubjects = LEAD.map((slug) => SUBJECTS.find((s) => s.slug === slug)!).filter(Boolean);
const moreSubjects = SUBJECTS.filter((s) => !LEAD.includes(s.slug));

export const metadata: Metadata = pageMeta({
  title: "Cambridge & Edexcel Online Tutor | Tandem Learner",
  description:
    "Live 1:1 online Cambridge and Edexcel tutoring, in your time zone. Chemistry, Biology, Maths, Physics, Computer Science, ICT. IGCSE, O Level, AS and A Level. First class free.",
  path: "/",
});

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-navy text-white">
        <div className="container-page py-14 md:py-24 grid gap-10 md:gap-14 md:grid-cols-[1.15fr_0.85fr] items-center">
          <div>
            <h1 className="text-[34px] md:text-[54px] font-extrabold leading-[1.08] mb-5">
              Cambridge and Edexcel tutor. Live 1:1 online. <span className="text-teal">Your first class is free.</span>
            </h1>
            <p className="text-[17px] md:text-[19px] text-white/80 max-w-[540px] mb-7">
              Chemistry, Biology and Maths, plus Physics, Computer Science and ICT, for IGCSE, O Level, AS and A Level. Live one-to-one
              online classes.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <BookButton pageCode="HOME" label="Book your free class" />
              <span className="text-[15px] font-semibold text-white/90">Classes in your time zone.</span>
            </div>
            <WhatsAppLine pageCode="HOME" dark />
          </div>
          <div>
            <PriceTable dark />
          </div>
        </div>
      </section>

      {/* How it works */}
      <Section id="how-it-works" title="How it works">
        <Steps />
      </Section>

      {/* What you get: live items only. Portal items show when SHOW_PORTAL_CLAIMS is true. */}
      <Section id="what-you-get" tone="mist" title="What you get" intro="Live classes. A free trial first. Exam-style practice.">
        <div className="max-w-[760px]">
          <Ticks
            items={[
              "Live one-to-one classes, online.",
              "A free 1-hour trial class before you pay.",
              "Exam-style practice questions on the topic.",
              ...(SHOW_PORTAL_CLAIMS ? ["Free access to our learning platform.", "A monthly progress report for one parent."] : []),
            ]}
          />
        </div>
      </Section>

      {/* Teacher: hidden until the founder turns SHOW_TEACHER_BLOCK on. */}
      {SHOW_TEACHER_BLOCK && (
        <Section id="teacher" title="Your teacher">
          <div className="max-w-[720px] rounded-xl border border-line bg-white p-6 md:p-7">
            <div className="text-[20px] font-bold text-navy mb-3">{TEACHER.name}</div>
            <Ticks items={TEACHER.claims} />
          </div>
        </Section>
      )}

      {/* Subjects */}
      <Section id="subjects" tone="mist" title="Subjects" intro="IGCSE, O Level, AS and A Level, Cambridge and Edexcel.">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {leadSubjects.map((s) =>
            isPublished(s.slug) ? (
              <Link
                key={s.slug}
                href={`/${s.slug}`}
                className="rounded-xl border-2 border-navy bg-white px-5 py-5 md:py-8 text-[24px] font-extrabold text-navy hover:-translate-y-0.5 transition-transform"
              >
                {s.name}
                <span className="block text-[14px] font-medium text-muted mt-1">See the page</span>
              </Link>
            ) : (
              <div key={s.slug} className="rounded-xl border-2 border-navy bg-white px-5 py-5 md:py-8 text-[24px] font-extrabold text-navy">
                {s.name}
              </div>
            ),
          )}
        </div>
        <h3 className="text-[15px] font-bold text-navy mt-8 mb-3">More subjects</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-[720px]">
          {moreSubjects.map((s) =>
            isPublished(s.slug) ? (
              <Link
                key={s.slug}
                href={`/${s.slug}`}
                className="rounded-lg border border-line bg-white px-3 py-3 text-[14.5px] font-semibold text-navy hover:-translate-y-0.5 transition-transform"
              >
                {s.name}
              </Link>
            ) : (
              <div key={s.slug} className="rounded-lg border border-line bg-white px-3 py-3 text-[14.5px] font-semibold text-navy">
                {s.name}
              </div>
            ),
          )}
        </div>
        {/* TODO(founder): keep Physics, Computer Science and ICT live while no tutor is hired for them? Nothing is unpublished. */}
      </Section>

      <FaqSection />

      <FinalCta title="Your first class is free." text="Fill in a short form. We reply by WhatsApp or email with a link to pick a time." pageCode="HOME" />
    </main>
  );
}
