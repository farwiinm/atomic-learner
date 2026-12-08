import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";

// TODO(founder): Phase 3. Rewrite this page.
export const metadata = pageMeta({ title: "Terms | Tandem Learner", description: "Terms of Tandem Learner's online tutoring.", path: "/terms", noindex: true }); // TODO(founder): set noindex to false after the Phase 3 rewrite

export default function TermsPage() {
  return (
    <main>
      <PageHero title="Terms" />
      <section className="py-16 md:py-20">
        <div className="container-page max-w-[720px] text-[15px] text-muted leading-relaxed space-y-4">
          <p>
            This page is a placeholder. Replace this content with Tandem Learner&apos;s actual
            terms of service before launch.
          </p>
        </div>
      </section>
    </main>
  );
}
