import type { Metadata } from "next";
import { Hero } from "@/components/Blocks";
import BookButton from "@/components/BookButton";
import WhatsAppLine from "@/components/WhatsAppLine";
import { EMAIL, WHATSAPP_DISPLAY } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Contact | Tandem Learner",
  description: "Contact Tandem Learner on WhatsApp or by email.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main>
      <Hero eyebrow="Contact" h1="Get in touch">
        <p className="text-[18px] text-muted max-w-[520px] mb-7">The quickest way to start is the free class form. We reply by WhatsApp or email with a link to pick a time.</p>
        <BookButton pageCode="CONTACT" label="Book your free class" />
        <WhatsAppLine pageCode="CONTACT" />
        <p className="text-[15.5px] text-ink mt-6 mb-0">
          WhatsApp {WHATSAPP_DISPLAY}
          <br />
          Email{" "}
          <a href={`mailto:${EMAIL}`} className="underline text-navy">
            {EMAIL}
          </a>
        </p>
      </Hero>
    </main>
  );
}
