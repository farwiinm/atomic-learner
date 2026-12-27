"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, MessageCircle } from "lucide-react";
import { getUtm } from "@/lib/utm";
import { trackBookingLinkClick, trackEnquiry, trackWhatsAppClick, whatsappUrl } from "@/lib/whatsapp";
import { SUBJECTS } from "@/content/subjects";
import { BOOKING_URL, EMAIL, REPLY_TIME, WHATSAPP_DISPLAY } from "@/content/site";

const BOARDS = ["Cambridge", "Edexcel", "Not sure yet"];
const GRADES = ["Grade 10", "Grade 11", "Grade 12", "Grade 13"];
const SUBJECT_OPTIONS = SUBJECTS.map((s) => s.name);

type Values = {
  studentName: string;
  email: string;
  contact: string;
  country: string;
  board: string;
  grade: string;
  topic: string;
  company: string;
};

const field = "w-full rounded-xl border border-line bg-white px-4 py-3 text-[16px] text-ink outline-none focus:border-navy";
const label = "block text-[14px] font-semibold text-navy mb-1.5";

export default function BookForm() {
  const params = useSearchParams();
  const from = (params.get("from") || "").toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 30) || "DIRECT";
  const pick = (value: string | null, options: string[]) =>
    options.find((o) => o.toLowerCase() === (value || "").toLowerCase()) || "";

  const startSubject = pick(params.get("subject"), SUBJECT_OPTIONS);
  const [v, setV] = useState<Values>(() => ({
    studentName: "",
    email: "",
    contact: "",
    country: "",
    board: pick(params.get("board"), BOARDS),
    grade: "",
    topic: "",
    company: "",
  }));
  // Subjects the student needs (many), and the one subject for the free class.
  const [subjects, setSubjects] = useState<string[]>(() => (startSubject ? [startSubject] : []));
  const [trialSubject, setTrialSubject] = useState<string>(startSubject);
  const [errors, setErrors] = useState<Record<string, string>>({});
  // How the family wants us to reply.
  const [replyBy, setReplyBy] = useState<"whatsapp" | "email">("whatsapp");
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  // After the details are saved: how we will reply, and the optional WhatsApp link.
  const [done, setDone] = useState<null | { channel: "whatsapp" | "email"; waUrl: string }>(null);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setV((p) => ({ ...p, [k]: e.target.value }));

  function toggleSubject(name: string) {
    const next = subjects.includes(name) ? subjects.filter((s) => s !== name) : [...subjects, name];
    setSubjects(next);
    setErrors((e) => ({ ...e, subjects: "", trialSubject: "" }));
    // Keep the free-class subject valid: one chosen subject picks itself, a removed one is cleared.
    if (next.length === 1) setTrialSubject(next[0]);
    else if (!next.includes(trialSubject)) setTrialSubject("");
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    const channel = replyBy;
    const err: Record<string, string> = {};
    if (v.studentName.trim().length < 1) err.studentName = "Please enter the student's first name or initials.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) err.email = "Please enter a valid email.";
    if (channel === "whatsapp" && v.contact.replace(/\D/g, "").length < 7) err.contact = "Please enter your WhatsApp number with country code.";
    if (v.country.trim().length < 2) err.country = "Please enter your country.";
    if (!v.board) err.board = "Please choose a syllabus.";
    if (!v.grade) err.grade = "Please choose a grade.";
    if (subjects.length === 0) err.subjects = "Please choose at least one subject.";
    else if (!trialSubject) err.trialSubject = "Please choose the one subject for the free class.";
    setErrors(err);
    if (Object.keys(err).length) return;

    // Save first and wait for the answer, so nobody is told "got it" when nothing was saved.
    setSending(true);
    setFailed(false);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, contact: channel === "whatsapp" ? v.contact : "", subjects, trialSubject, page: from, channel, utm: getUtm() }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean };
      if (!res.ok || !data.ok) throw new Error("not saved");
    } catch {
      setSending(false);
      setFailed(true);
      return;
    }

    const others = subjects.filter((s) => s !== trialSubject);
    const lines = [
      `Hi, I'd like a free ${trialSubject} class.`,
      `Student: ${v.studentName.trim()}`,
      `Country: ${v.country.trim()}`,
      `Board: ${v.board}`,
      `Grade: ${v.grade}`,
      `Free class subject: ${trialSubject}`,
      v.topic.trim() ? `Main topic for the free class: ${v.topic.trim()}` : "",
      others.length ? `Also needs: ${others.join(", ")}` : "",
      `Email: ${v.email.trim()}`,
      channel === "whatsapp" ? `WhatsApp: ${v.contact.trim()}` : "",
    ].filter(Boolean);
    trackEnquiry(from, channel);
    setSending(false);
    setDone({ channel, waUrl: whatsappUrl(lines.join("\n")) });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const err = (k: string) => (errors[k] ? <p className="text-[13.5px] text-red-700 mt-1 mb-0">{errors[k]}</p> : null);

  if (done) {
    // Show where the reply will come FROM, so families know which number or address to expect.
    const where = done.channel === "whatsapp" ? `WhatsApp from ${WHATSAPP_DISPLAY}` : `email from ${EMAIL}`;
    return (
      <div className="rounded-xl border border-line bg-mist p-6 md:p-8" role="status">
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-navy">
          <Check size={22} className="text-teal" aria-hidden="true" />
        </div>
        <h2 className="mb-2 text-[24px] font-extrabold text-navy">Got it. Your details are with us.</h2>
        <p className="mb-4 max-w-[560px] text-[16px] text-ink">
          We will reply by {where} {REPLY_TIME}, with a link to pick a time for the free class.
        </p>
        <ul className="mb-5 list-none space-y-1 p-0 text-[15px] text-ink">
          <li><span className="font-semibold text-navy">Student:</span> {v.studentName.trim()}</li>
          <li><span className="font-semibold text-navy">Free class:</span> {trialSubject}</li>
          {v.topic.trim() && <li><span className="font-semibold text-navy">Topic:</span> {v.topic.trim()}</li>}
          <li><span className="font-semibold text-navy">Board and grade:</span> {v.board}, {v.grade}</li>
        </ul>
        <p className="mb-5 max-w-[560px] text-[15px] text-ink">
          Prefer to pick a time yourself?{" "}
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackBookingLinkClick(from)}
            className="font-semibold text-navy underline underline-offset-2"
          >
            Book here
          </a>
          . Times show in your own time zone.
        </p>
        {done.channel === "whatsapp" && (
          <>
            <p className="mb-3 max-w-[560px] text-[15px] text-muted">
              Want to skip the wait for a first hello? Send us a message now. Nothing else is needed from you.
            </p>
            <a
              href={done.waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick(from)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal px-6 py-3 text-[15px] font-semibold text-navy"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Message us on WhatsApp now
            </a>
          </>
        )}
      </div>
    );
  }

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
      </div>

      {/* Subjects needed: choose as many as you like */}
      <fieldset>
        <legend className={label}>Subjects the student needs <span className="font-normal text-muted">(choose all that apply)</span></legend>
        <div className="flex flex-wrap gap-2.5">
          {SUBJECT_OPTIONS.map((name) => {
            const on = subjects.includes(name);
            return (
              <label
                key={name}
                className={`flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-[15px] font-semibold transition-colors ${
                  on ? "border-navy bg-navy text-white" : "border-line bg-white text-navy hover:border-navy"
                }`}
              >
                <input type="checkbox" className="sr-only" checked={on} onChange={() => toggleSubject(name)} />
                {on && <Check size={15} className="text-teal" aria-hidden="true" />}
                {name}
              </label>
            );
          })}
        </div>
        {err("subjects")}
      </fieldset>

      {/* The free class covers one subject only */}
      {subjects.length > 0 && (
        <fieldset className="rounded-xl border border-line bg-mist p-4 md:p-5">
          <legend className="px-1 text-[14px] font-semibold text-navy">The free class covers one subject</legend>
          {subjects.length === 1 ? (
            <p className="m-0 text-[15px] text-ink">
              Free class subject: <span className="font-bold text-navy">{subjects[0]}</span>
            </p>
          ) : (
            <>
              <p className="mt-0 mb-3 text-[14px] text-muted">Pick the one subject you want for the free class. We cover the others in regular classes.</p>
              <div className="flex flex-wrap gap-2.5">
                {subjects.map((name) => (
                  <label
                    key={name}
                    className={`flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-[15px] font-semibold ${
                      trialSubject === name ? "border-navy bg-white text-navy ring-2 ring-teal" : "border-line bg-white text-navy hover:border-navy"
                    }`}
                  >
                    <input type="radio" name="trialSubject" className="sr-only" checked={trialSubject === name} onChange={() => {
                      setTrialSubject(name);
                      setErrors((e) => ({ ...e, trialSubject: "" }));
                    }} />
                    {name}
                  </label>
                ))}
              </div>
              {err("trialSubject")}
            </>
          )}
          <div className="mt-4">
            <label htmlFor="topic" className={label}>
              Main topic for the free class <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id="topic"
              className={field}
              value={v.topic}
              onChange={set("topic")}
              maxLength={200}
              placeholder="For example: quadratic equations, or moles"
            />
          </div>
        </fieldset>
      )}

      {/* How should we reply? */}
      <fieldset>
        <legend className={label}>How should we reach you?</legend>
        <div className="flex flex-wrap gap-2.5">
          {([["whatsapp", "WhatsApp"], ["email", "Email"]] as const).map(([id, text]) => (
            <label
              key={id}
              className={`flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-[15px] font-semibold transition-colors ${
                replyBy === id ? "border-navy bg-navy text-white" : "border-line bg-white text-navy hover:border-navy"
              }`}
            >
              <input
                type="radio"
                name="replyBy"
                className="sr-only"
                checked={replyBy === id}
                onChange={() => {
                  setReplyBy(id);
                  setErrors((e) => ({ ...e, contact: "" }));
                }}
              />
              {replyBy === id && <Check size={15} className="text-teal" aria-hidden="true" />}
              {text}
            </label>
          ))}
        </div>
        <p className="mt-2 mb-0 text-[14px] text-muted">
          We will send a link to pick your class time {REPLY_TIME}.
        </p>
        {replyBy === "whatsapp" && (
          <div className="mt-4 md:max-w-[50%]">
            <label htmlFor="contact" className={label}>WhatsApp number</label>
            <input id="contact" type="tel" className={field} value={v.contact} onChange={set("contact")} autoComplete="tel" placeholder="With country code" />
            {err("contact")}
          </div>
        )}
      </fieldset>

      {/* Honeypot: people never see this. */}
      <div className="hidden" aria-hidden="true">
        <label>Company<input tabIndex={-1} autoComplete="off" value={v.company} onChange={set("company")} /></label>
      </div>
      {failed && (
        <p role="alert" className="m-0 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-[14.5px] text-red-800">
          That did not send. Please try again, or write to {EMAIL}.
        </p>
      )}
      <button
        type="submit"
        disabled={sending}
        className="inline-flex w-full md:w-auto items-center justify-center gap-2 rounded-xl bg-teal px-7 py-3.5 text-[15.5px] font-semibold text-navy hover:-translate-y-0.5 transition-all disabled:opacity-70"
      >
        {sending ? "Sending..." : "Book my free class"}
      </button>
    </form>
  );
}
