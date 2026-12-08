"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { trackWhatsAppClick, whatsappUrl } from "@/lib/whatsapp";
import { SUBJECTS } from "@/content/subjects";

const BOARDS = ["Cambridge", "Edexcel", "Not sure yet"];
const GRADES = ["Grade 10", "Grade 11", "Grade 12", "Grade 13"];
const SUBJECT_OPTIONS = SUBJECTS.map((s) => s.name);

type Values = Record<string, string>;
const EMPTY: Values = {
  studentName: "", email: "", contact: "", country: "", board: "", grade: "", subject: "", company: "",
};

const field = "w-full rounded-xl border border-line bg-white px-4 py-3 text-[16px] text-ink outline-none focus:border-navy";
const label = "block text-[14px] font-semibold text-navy mb-1.5";

export default function BookForm() {
  const [v, setV] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setV((p) => ({ ...p, [k]: e.target.value }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (v.studentName.trim().length < 1) err.studentName = "Please enter the student's first name or initials.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) err.email = "Please enter a valid email.";
    if (v.contact.replace(/\D/g, "").length < 7) err.contact = "Please enter a phone or WhatsApp number.";
    if (v.country.trim().length < 2) err.country = "Please enter your country.";
    if (!v.board) err.board = "Please choose a syllabus.";
    if (!v.grade) err.grade = "Please choose a grade.";
    if (!v.subject) err.subject = "Please choose a subject.";
    setErrors(err);
    if (Object.keys(err).length) return;

    // Save in the background. keepalive lets it finish while WhatsApp opens.
    try {
      fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, page: "BOOK" }),
        keepalive: true,
      }).catch(() => {});
    } catch {
      /* the WhatsApp message below still carries every detail */
    }

    const lines = [
      `Hi, I'd like a free ${v.subject} class.`,
      `Student: ${v.studentName.trim()}`,
      `Country: ${v.country.trim()}`,
      `Board: ${v.board}`,
      `Grade: ${v.grade}`,
      `Subject: ${v.subject}`,
      `Email: ${v.email.trim()}`,
      `Contact: ${v.contact.trim()}`,
      "[WEB-BOOK]",
    ].filter(Boolean);

    trackWhatsAppClick("BOOK");
    window.location.href = whatsappUrl("BOOK", lines.join("\n"));
  }

  const err = (k: string) => (errors[k] ? <p className="text-[13.5px] text-red-700 mt-1 mb-0">{errors[k]}</p> : null);

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="studentName" className={label}>Student&apos;s first name or initials</label>
          <input id="studentName" className={field} value={v.studentName} onChange={set("studentName")} autoComplete="off" />
          {err("studentName")}
        </div>
        <div>
          <label htmlFor="email" className={label}>Email</label>
          <input id="email" type="email" className={field} value={v.email} onChange={set("email")} autoComplete="email" />
          {err("email")}
        </div>
        <div>
          <label htmlFor="contact" className={label}>Phone or WhatsApp number</label>
          <input id="contact" type="tel" className={field} value={v.contact} onChange={set("contact")} autoComplete="tel" placeholder="With country code" />
          {err("contact")}
        </div>
        <div>
          <label htmlFor="country" className={label}>Country</label>
          <input id="country" className={field} value={v.country} onChange={set("country")} autoComplete="country-name" />
          {err("country")}
        </div>
        <div>
          <label htmlFor="board" className={label}>Syllabus</label>
          <select id="board" className={field} value={v.board} onChange={set("board")}>
            <option value="">Choose</option>
            {BOARDS.map((c) => <option key={c}>{c}</option>)}
          </select>
          {err("board")}
        </div>
        <div>
          <label htmlFor="grade" className={label}>Grade</label>
          <select id="grade" className={field} value={v.grade} onChange={set("grade")}>
            <option value="">Choose</option>
            {GRADES.map((c) => <option key={c}>{c}</option>)}
          </select>
          {err("grade")}
        </div>
        <div>
          <label htmlFor="subject" className={label}>Subject</label>
          <select id="subject" className={field} value={v.subject} onChange={set("subject")}>
            <option value="">Choose</option>
            {SUBJECT_OPTIONS.map((c) => <option key={c}>{c}</option>)}
          </select>
          {err("subject")}
        </div>
      </div>
      {/* Honeypot: people never see this. */}
      <div className="hidden" aria-hidden="true">
        <label>Company<input tabIndex={-1} autoComplete="off" value={v.company} onChange={set("company")} /></label>
      </div>
      <button type="submit" className="inline-flex w-full md:w-auto items-center justify-center gap-2 rounded-xl bg-teal px-7 py-3.5 text-[15.5px] font-semibold text-navy hover:-translate-y-0.5 transition-all">
        <MessageCircle size={19} aria-hidden="true" />
        Send on WhatsApp
      </button>
    </form>
  );
}
