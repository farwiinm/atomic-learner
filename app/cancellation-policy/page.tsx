import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";

// TODO(founder): Phase 3. Rewrite this page.
export const metadata = pageMeta({ title: "Cancellation & Rescheduling Policy | Tandem Learner", description: "How to cancel or reschedule a Tandem Learner class.", path: "/cancellation-policy", noindex: true }); // TODO(founder): set noindex to false after the Phase 3 rewrite

export default function CancellationPolicyPage() {
  return (
    <main>
      <PageHero title="Cancellation & Rescheduling Policy" />
      <section className="py-16 md:py-20">
        <div className="container-page max-w-[720px] text-[15px] text-muted leading-relaxed space-y-4">
          <p>
            This page is a placeholder. Replace this content with Tandem Learner&apos;s actual
            cancellation and rescheduling policy, for example, how much notice is required to
            reschedule a session, and how cancellations are handled.
          </p>
        </div>
      </section>
    </main>
  );
}
