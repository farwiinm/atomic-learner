import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { FaqSection, FinalCta, Section, Steps, Ticks } from "@/components/Blocks";
import PriceTable from "@/components/PriceTable";
import BookButton from "@/components/BookButton";
import { TEACHER } from "@/content/site";
import { SUBJECTS, isPublished } from "@/content/subjects";

export const metadata: Metadata = pageMeta({
  title: "Cambridge & Edexcel Online Tutor | Tandem Learner",
  description:
    "Live 1:1 online Cambridge and Edexcel tutoring, in your time zone. Maths, Physics, Chemistry, Biology, Computer Science, ICT. IGCSE, O Level, AS and A Level. First class free.",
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
              Maths, Physics, Chemistry, Biology, Computer Science and ICT for IGCSE, O Level, AS and A Level. One teacher, one student, on
              Google Meet.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <BookButton pageCode="HOME" label="Book your free class" />
              <span className="text-[15px] font-semibold text-white/90">Classes in your time zone.</span>
            </div>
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

      {/* What you get */}
      <Section id="what-you-get" tone="mist" title="What you get" intro="One teacher. A plan. Regular practice. Clear reporting.">
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-4 max-w-[980px]">
          <Ticks
            items={[
              "Live one-to-one classes on Google Meet.",
              "A study plan within 24 hours of the free class.",
              "Free access to our learning platform.",
              "Classes in your time zone. Tell us when you are free and we suggest slots.",
            ]}
          />
          <Ticks
            items={[
              "A monthly progress report for one parent.",
              "Exam-style questions in every class.",
              "The same price for every family. No discounts, no surprises.",
            ]}
          />
        </div>
      </Section>

      {/* Teacher */}
      <Section id="teacher" title="Your teacher">
        <div className="max-w-[720px] rounded-xl border border-line bg-white p-6 md:p-7">
          <div className="text-[20px] font-bold text-navy mb-3">{TEACHER.name}</div>
          <Ticks items={TEACHER.claims} />
        </div>
      </Section>

      {/* Subjects */}
      <Section id="subjects" tone="mist" title="Subjects" intro="IGCSE, O Level, AS and A Level, Cambridge and Edexcel.">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {SUBJECTS.map((s) =>
            isPublished(s.slug) ? (
              <Link
                key={s.slug}
                href={`/${s.slug}`}
                className="rounded-xl border border-navy bg-white px-4 py-5 text-[16px] font-bold text-navy hover:-translate-y-0.5 transition-transform"
              >
                {s.name}
                <span className="block text-[13px] font-medium text-muted mt-1">See the page</span>
              </Link>
            ) : (
              <div key={s.slug} className="rounded-xl border border-line bg-white px-4 py-5 text-[16px] font-bold text-navy">
                {s.name}
              </div>
            ),
          )}
        </div>
      </Section>

      <FaqSection />

      <FinalCta title="Your first class is free." text="Fill in a short form. We reply by WhatsApp or email with a link to pick a time." pageCode="HOME" />
    </main>
  );
}
