import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Blocks";
import BookButton from "@/components/BookButton";

export const metadata: Metadata = { title: "Page not found | Tandem Learner", robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <main>
      <Hero eyebrow="404" h1="We can&apos;t find that page.">
        <p className="text-[18px] text-muted max-w-[520px] mb-7">
          Try the <Link href="/" className="underline text-navy">home page</Link>, or book a free class.
        </p>
        <BookButton pageCode="HOME" label="Book a free class" />
      </Hero>
    </main>
  );
}
