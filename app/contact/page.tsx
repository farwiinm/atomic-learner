import type { Metadata } from "next";
import { Hero } from "@/components/Blocks";
import WhatsAppButton from "@/components/WhatsAppButton";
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
      <Hero eyebrow="Contact" h1="Message us on WhatsApp">
        <p className="text-[18px] text-muted max-w-[520px] mb-7">The quickest way to start is a message. We reply with class times.</p>
        <WhatsAppButton pageCode="CONTACT" label="WhatsApp us" />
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
