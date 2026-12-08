import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";

// TODO(founder): Phase 3. Rewrite this page. It must mention Google Analytics and Vercel Analytics,
// the WhatsApp enquiry details we store, and overseas visitors (for example Singapore PDPA).
export const metadata = pageMeta({ title: "Privacy Policy | Tandem Learner", description: "How Tandem Learner handles personal information.", path: "/privacy", noindex: true }); // TODO(founder): set noindex to false after the Phase 3 rewrite

export default function PrivacyPage() {
  return (
    <main>
      <PageHero title="Privacy Policy" />
      <section className="py-16 md:py-20">
        <div className="container-page max-w-[720px] prose-sm text-[15px] text-muted leading-relaxed space-y-4">
          <p>
            This page is a placeholder. Replace this content with Tandem Learner&apos;s actual
            privacy policy before launch, covering what information is collected (e.g. through
            enquiry forms, diagnostic assessments and website analytics), how it is stored (via
            Supabase), and how parents or students can request access to or deletion of their
            data.
          </p>
        </div>
      </section>
    </main>
  );
}
