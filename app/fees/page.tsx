import type { Metadata } from "next";
import { FaqSection, FinalCta, Hero, Section, Ticks } from "@/components/Blocks";
import PriceTable from "@/components/PriceTable";
import BookButton from "@/components/BookButton";
import { SHOW_PAYMENT_POLICY, SHOW_PORTAL_CLAIMS } from "@/content/flags";
import { CLASS_LENGTH, FREE_CLASS_LENGTH, PRICES } from "@/content/site";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, pageMeta, serviceLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: `Fees: USD ${PRICES[0].usd} and USD ${PRICES[1].usd} per Class | Tandem Learner`,
  description: `Live 1:1 online Cambridge and Edexcel classes. USD ${PRICES[0].usd} per class for ${PRICES[0].level}, USD ${PRICES[1].usd} for ${PRICES[1].level}. Your first class is free.`,
  path: "/fees",
});

// TODO(founder): the monthly table below is only shown when SHOW_PAYMENT_POLICY is true.
// It assumes 4 and 8 classes a month. Confirm before turning the flag on.
const MONTHLY_CLASSES = [4, 8];

export default function Fees() {
  return (
    <main>
      <JsonLd data={[breadcrumbLd([{ name: "Fees", path: "/fees" }]), serviceLd({ name: "Live 1:1 online Cambridge and Edexcel tutoring", description: "Live one-to-one online classes. First class free.", path: "/fees" })]} />
      <Hero eyebrow="Fees" h1="Simple fees. First class free." aside={<PriceTable />}>
        <p className="text-[18px] text-muted max-w-[520px] mb-7">
          Pay per {CLASS_LENGTH} class. The price depends only on the level (O Level and IGCSE, or A Level and IAL), and it is the same
          for every family. Priced in USD. No discounts.
        </p>
        <BookButton pageCode="FEES" label="Book your free class" />
      </Hero>

      <Section id="free-class" title="The free first class" intro={`${FREE_CLASS_LENGTH}. No card. No obligation.`}>
        <div className="max-w-[760px]">
          <Ticks
            items={[
              "A topic check, to see where the student is.",
              "One real lesson.",
              "A few exam-style questions.",
            ]}
          />
        </div>
      </Section>

      <Section id="included" tone="mist" title="What every class includes">
        <div className="max-w-[760px]">
          <Ticks
            items={[
              "Live one-to-one classes, online.",
              "Exam-style practice questions on the topic.",
              ...(SHOW_PORTAL_CLAIMS ? ["Free access to our learning platform.", "A monthly progress report for one parent."] : []),
            ]}
          />
        </div>
      </Section>

      {SHOW_PAYMENT_POLICY && (
        <Section id="monthly" title="What it costs a month">
          <div className="overflow-x-auto rounded-xl border border-line bg-white max-w-[760px]">
            <table className="w-full text-left text-[15px]">
              <thead>
                <tr className="bg-mist text-[13px] text-navy/70">
                  <th className="px-4 py-3 font-semibold">Level</th>
                  {MONTHLY_CLASSES.map((n) => (
                    <th key={n} className="px-4 py-3 font-semibold">{n} classes a month</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PRICES.map((p) => (
                  <tr key={p.id} className="border-t border-line">
                    <td className="px-4 py-3 font-semibold text-navy">{p.level}</td>
                    {MONTHLY_CLASSES.map((n) => (
                      <td key={n} className="px-4 py-3">USD {p.usd * n}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* TODO(founder): payment text goes here once the policy is approved. */}
        </Section>
      )}

      <FaqSection />

      <FinalCta title="Your first class is free." text="Fill in a short form. We reply by WhatsApp or email with a link to pick a time." pageCode="FEES" />
    </main>
  );
}
