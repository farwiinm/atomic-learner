"use client";

import { usePathname } from "next/navigation";
import BookButton from "./BookButton";
import { pageCodeFor } from "@/lib/whatsapp";

/** Book button that picks its page code from the current URL. Used in the footer. */
export default function PageBookButton(props: { label?: string; size?: "sm" | "md" }) {
  const pathname = usePathname() || "/";
  return <BookButton pageCode={pageCodeFor(pathname)} {...props} />;
}
