import Link from "next/link";
import Logo from "./Logo";
import PageBookButton from "./PageBookButton";
import { EMAIL, FOOTER_LINE, MAIN_NAV, SOCIAL_LINKS, WHATSAPP_DISPLAY } from "@/content/site";
import { publishedSubjects } from "@/content/subjects";

const LINKS = [...publishedSubjects().map((s) => ({ href: `/${s.slug}`, label: s.name })), ...MAIN_NAV];

export default function Footer() {
  return (
    <footer className="bg-navy text-white" data-hide-floating>
      <div className="container-page grid gap-10 py-12 md:grid-cols-3">
        <div>
          <Link href="/" aria-label="Tandem Learner home">
            <Logo dark />
          </Link>
          <p className="text-[14.5px] text-white/70 max-w-[300px] mt-3 mb-0">
            Live one-to-one online tutoring for Cambridge and Edexcel students.
          </p>
        </div>
        <div>
          <div className="text-[13px] font-bold uppercase tracking-wide text-white/60 mb-3">Contact</div>
          <ul className="space-y-1.5 text-[14.5px] m-0 p-0 list-none">
            <li>
              <a href={`mailto:${EMAIL}`} className="underline underline-offset-2">
                {EMAIL}
              </a>
            </li>
            <li className="text-white/80">WhatsApp {WHATSAPP_DISPLAY}</li>
            {SOCIAL_LINKS.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <PageBookButton label="Book a free class" size="sm" />
          </div>
        </div>
        <div>
          <div className="text-[13px] font-bold uppercase tracking-wide text-white/60 mb-3">Pages</div>
          <ul className="space-y-2 text-[14.5px] m-0 p-0 list-none">
            {LINKS.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="hover:underline">{p.label}</Link>
              </li>
            ))}
            <li><Link href="/book-free-trial" className="hover:underline">Book a free class</Link></li>
            <li><Link href="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15 py-5">
        <div className="container-page flex flex-col gap-2 md:flex-row md:items-center md:justify-between text-[13px] text-white/65">
          <span>
            &copy; {new Date().getFullYear()} Tandem Learner. {FOOTER_LINE}
          </span>
          <span className="flex gap-4">
            <Link href="/privacy" className="hover:underline">Privacy</Link>
            <Link href="/terms" className="hover:underline">Terms</Link>
            <Link href="/cancellation-policy" className="hover:underline">Cancellation policy</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
