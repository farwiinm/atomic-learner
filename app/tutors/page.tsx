import type { Metadata } from "next";
import { Hero, Section } from "@/components/Blocks";
import WhatsAppButton from "@/components/WhatsAppButton";
import { PUBLISH_TUTORS_PAGE } from "@/content/flags";
import { pageMeta } from "@/lib/seo";
import { HIRING_STEPS, TUTOR_PAY_LINE } from "@/content/tutors";

export const metadata: Metadata = pageMeta({
  title: "Teach with Tandem Learner | Tandem Learner",
  description: "Apply to teach live 1:1 online Cambridge and Edexcel classes with Tandem Learner.",
  path: "/tutors",
  noindex: !PUBLISH_TUTORS_PAGE,
});

export default function TutorsPage() {
  return (
    <main>
      <Hero eyebrow="Tutors" h1="Teach with Tandem Learner">
        <p className="text-[18px] text-muted max-w-[560px] mb-7">
          We are building a team of careful, reliable tutors for live one-to-one online classes. {TUTOR_PAY_LINE}
        </p>
        <WhatsAppButton pageCode="TUTOR" message="Hi, I'd like to apply to teach." label="Message us to apply" />
      </Hero>
      <Section id="hiring" title="How we hire" intro="Seven steps. We do not skip any.">
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 m-0 p-0 list-none">
          {HIRING_STEPS.map((s, i) => (
            <li key={s} className="bg-white border border-line rounded-xl p-5">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-[14px] font-bold text-teal">{i + 1}</div>
              <div className="text-[16.5px] font-bold text-navy">{s}</div>
            </li>
          ))}
        </ol>
      </Section>
    </main>
  );
}
