"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { bookHref, trackCtaClick } from "@/lib/whatsapp";

/** Every "free class" button on the site. It opens the Book form and remembers the page it came from. */
export default function BookButton({
  pageCode,
  label = "Book a free class",
  variant = "teal",
  full = false,
  size = "md",
  className = "",
  subject,
  board,
}: {
  pageCode: string;
  label?: string;
  variant?: "teal" | "navy";
  full?: boolean;
  size?: "sm" | "md";
  className?: string;
  subject?: string;
  board?: string;
}) {
  const look = variant === "teal" ? "bg-teal text-navy" : "bg-navy text-white";
  const pad = size === "sm" ? "px-5 py-2.5 text-[14.5px]" : "px-7 py-3.5 text-[15.5px]";
  return (
    <Link
      href={bookHref(pageCode, { subject, board })}
      onClick={() => trackCtaClick(pageCode)}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-150 hover:-translate-y-0.5 ${look} ${pad} ${full ? "w-full" : ""} ${className}`}
    >
      <MessageCircle size={size === "sm" ? 17 : 19} aria-hidden="true" />
      {label}
    </Link>
  );
}
