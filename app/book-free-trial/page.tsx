import type { Metadata } from "next";
import { Suspense } from "react";
import BookForm from "@/components/BookForm";
import { pageMeta } from "@/lib/seo";
import { REPLY_TIME } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "Book Your Free Class | Tandem Learner",
  description: "Tell us the student's grade, board and subject. We reply by WhatsApp or email with a link to pick a class time.",
  path: "/book-free-trial",
});

export default function BookPage() {
  return (
    <main>
      <section className="bg-mist pt-12 pb-10 md:pt-16">
        <div className="container-page">
          <h1 className="text-[32px] md:text-[44px] font-extrabold leading-[1.1] text-navy mb-3">Book your free class</h1>
          <p className="text-[17px] text-muted max-w-[560px] m-0">Fill this in. We reply by WhatsApp or email {REPLY_TIME} with a link to pick a time.</p>
        </div>
      </section>
      <section className="py-10 md:py-14">
        <div className="container-page max-w-[860px]">
          <Suspense fallback={null}>
            <BookForm />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
