"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import WhatsAppButton from "./WhatsAppButton";
import { ChevronDown } from "lucide-react";
import { MAIN_NAV } from "@/content/site";
import { publishedSubjects } from "@/content/subjects";
import { pageCodeFor } from "@/lib/whatsapp";

const SUBJECT_LINKS = publishedSubjects().map((s) => ({ href: `/${s.slug}`, label: s.name }));

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || "/";
  const code = pageCodeFor(pathname);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur-md">
        <div className="container-page flex items-center justify-between py-3.5">
          <Link href="/" aria-label="Tandem Learner home">
            <Logo />
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-[14.5px] font-medium" aria-label="Main">
            {SUBJECT_LINKS.length > 0 && (
              <div className="relative group">
                <button className="flex items-center gap-1 text-navy/75 hover:text-navy transition-colors" aria-haspopup="true">
                  Subjects <ChevronDown size={15} aria-hidden="true" />
                </button>
                <div className="invisible absolute left-0 top-full z-50 pt-3 opacity-0 transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="min-w-[200px] rounded-xl border border-line bg-white p-2 shadow-lg shadow-navy/10">
                    {SUBJECT_LINKS.map((link) => (
                      <Link key={link.href} href={link.href} className="block rounded-lg px-3 py-2 text-navy hover:bg-mist">
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
            {MAIN_NAV.map((link) => (
              <Link key={link.href} href={link.href} className="text-navy/75 hover:text-navy transition-colors">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <WhatsAppButton pageCode={code} label="WhatsApp us" size="sm" />
          </div>

          <button
            className="md:hidden p-2 text-navy"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Outside <header>: backdrop-blur on the header would trap this fixed panel inside it. */}
      {open && (
        <div className="md:hidden fixed inset-x-0 bottom-0 top-[61px] z-40 bg-white overflow-y-auto">
          <nav className="container-page flex flex-col gap-1 pt-6 pb-10" aria-label="Mobile">
            {SUBJECT_LINKS.length > 0 && (
              <div className="border-b border-line py-4">
                <div className="mb-2 text-[13px] font-bold uppercase tracking-wide text-muted">Subjects</div>
                <div className="grid grid-cols-2 gap-x-4">
                  {SUBJECT_LINKS.map((link) => (
                    <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="py-2.5 text-[16.5px] font-medium text-navy">
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {MAIN_NAV.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-4 text-[17px] font-medium text-navy border-b border-line"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-6">
              <WhatsAppButton pageCode={code} label="WhatsApp us" full />
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
