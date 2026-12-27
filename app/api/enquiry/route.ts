import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { notifyEmail, resendKey, supabaseKey, supabaseUrl } from "@/lib/env";
import { SUBJECTS } from "@/content/subjects";

/**
 * Saves a Book page enquiry (Supabase and an email copy to the founder).
 * The form waits for this answer. It says ok only if the enquiry reached
 * the database or the founder's inbox, so nobody is told "got it" for nothing.
 */
const BOARDS = ["Cambridge", "Edexcel", "Not sure yet"];
const GRADES = ["Grade 10", "Grade 11", "Grade 12", "Grade 13"];

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const s = (k: string, max = 200) => String(b[k] ?? "").trim().slice(0, max);

  if (s("company")) return NextResponse.json({ ok: true }); // honeypot

  const allowed = SUBJECTS.map((x) => x.name);
  const subjectList = Array.isArray(b.subjects)
    ? Array.from(new Set((b.subjects as unknown[]).map((x) => String(x)).filter((x) => allowed.includes(x))))
    : [];
  const replyBy = s("channel") === "email" ? "email" : "whatsapp";
  const trialSubject = s("trialSubject", 40);
  // Campaign tags from the visitor's first landing. Optional. Never blocks a save.
  const utmIn = (b.utm && typeof b.utm === "object" ? (b.utm as Record<string, unknown>) : {}) as Record<string, unknown>;
  const u = (k: string) => String(utmIn[k] ?? "").trim().replace(/[^\w\-.~ +%:/]/g, "").slice(0, 100);
  const utm = { utm_source: u("utm_source"), utm_medium: u("utm_medium"), utm_campaign: u("utm_campaign"), utm_content: u("utm_content") };
  const utmText = Object.entries(utm)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}=${v}`)
    .join(" ");
  const topic = s("topic", 200);

  const row = {
    name: s("studentName", 60), // student first name or initials only
    contact_role: "parent",
    // Empty when the family chose to be reached by email.
    whatsapp: replyBy === "whatsapp" ? s("contact", 40) : "",
    email: s("email", 120),
    country: s("country", 60),
    syllabus: s("board", 40),
    level: s("grade", 20),
    // The free-class subject comes first, then any others the student needs.
    subjects: subjectList.includes(trialSubject) ? [trialSubject, ...subjectList.filter((x) => x !== trialSubject)] : subjectList,
    mode: "online",
    preferred_times: null as string | null,
    time_zone: null as string | null,
    exam_session: null as string | null,
    // Page the visitor came from. "(reply by email)" marks families who chose email.
    heard_from: `${s("page", 28) || "DIRECT"}${replyBy === "email" ? " (reply by email)" : ""}`,
    consent: true,
    trial_subject: trialSubject,
    trial_topic: topic || null,
    utm_source: utm.utm_source || null,
    utm_medium: utm.utm_medium || null,
    utm_campaign: utm.utm_campaign || null,
    utm_content: utm.utm_content || null,
  };

  const valid =
    row.name.length >= 1 &&
    (replyBy === "email" || row.whatsapp.replace(/\D/g, "").length >= 7) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email) &&
    row.country.length >= 2 &&
    BOARDS.includes(row.syllabus) &&
    GRADES.includes(row.level) &&
    row.subjects.length > 0 &&
    subjectList.includes(trialSubject);
  if (!valid) return NextResponse.json({ ok: false }, { status: 400 });

  let dbStatus = "NOT SAVED: Supabase keys are missing on the server";
  const url = supabaseUrl();
  const key = supabaseKey();
  if (url && key) {
    try {
      const supabase = createClient(url, key, { auth: { persistSession: false } });
      // Try the full row. If a newer column is not in the database yet, drop that group and try again,
      // keeping the details in existing columns (heard_from, preferred_times). The enquiry is never lost for a missing column.
      const noUtm = (r: typeof row) => {
        const { utm_source, utm_medium, utm_campaign, utm_content, ...rest } = r;
        void utm_source; void utm_medium; void utm_campaign; void utm_content;
        return { ...rest, heard_from: `${rest.heard_from}${utmText ? ` | ${utmText}` : ""}` };
      };
      const noTrial = (r: ReturnType<typeof noUtm>) => {
        const { trial_subject, trial_topic, ...rest } = r;
        return { ...rest, preferred_times: `Free class: ${trial_subject}${trial_topic ? `. Topic: ${trial_topic}` : ""}` };
      };
      const isColumnError = (m: string) => /column|schema cache|trial_(subject|topic)|utm_/i.test(m);
      let { error } = await supabase.from("enquiries").insert(row);
      if (error && isColumnError(error.message)) {
        const second = noUtm(row);
        const retry = await supabase.from("enquiries").insert(second);
        error = retry.error;
        if (!error) dbStatus = "saved (run the new SQL to add the campaign columns)";
        else if (isColumnError(error.message)) {
          const third = await supabase.from("enquiries").insert(noTrial(second));
          error = third.error;
          if (!error) dbStatus = "saved (run the new SQL to add the trial and campaign columns)";
        }
      }
      if (error) {
        console.error("enquiry save failed:", error.message);
        dbStatus = `NOT SAVED: ${error.message}`;
      } else if (dbStatus.startsWith("NOT SAVED")) dbStatus = "saved";
    } catch (e) {
      console.error("enquiry save error:", e);
      dbStatus = `NOT SAVED: ${e instanceof Error ? e.message : "unknown error"}`;
    }
  }

  const dbSaved = dbStatus.startsWith("saved");
  let emailSent = false;
  const resendApiKey = resendKey();
  const notifyTo = notifyEmail();
  if (resendApiKey && notifyTo) {
    try {
      const text = [
        replyBy === "email"
          ? "New website enquiry. REPLY BY EMAIL (no WhatsApp). Send the booking link within 24 hours."
          : "New website enquiry. REPLY BY WHATSAPP. Send the booking link within 24 hours.",
        `Database: ${dbStatus}`,
        "",
        `Student: ${row.name}`,
        `Reply by: ${replyBy === "email" ? `Email (${row.email})` : `WhatsApp (${row.whatsapp})`}`,
        `Email: ${row.email}`,
        `Country: ${row.country}`,
        `Board: ${row.syllabus}`,
        `Grade: ${row.level}`,
        `Free class subject: ${row.trial_subject}`,
        `Main topic for the free class: ${row.trial_topic ?? "-"}`,
        `All subjects needed: ${row.subjects.join(", ")}`,
        `Came from page: ${row.heard_from ?? "-"}`,
        `Campaign: ${utmText || "-"}`,
      ].join("\n");
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendApiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.RESEND_FROM || "Tandem Learner <onboarding@resend.dev>",
          to: [notifyTo],
          reply_to: row.email,
          subject: `Website enquiry (reply by ${replyBy}): ${row.level}, ${row.trial_subject}, ${row.country}`,
          text,
        }),
      });
      if (res.ok) emailSent = true;
      else console.error("enquiry email failed:", res.status);
    } catch (e) {
      console.error("enquiry email error:", e);
    }
  }
  // Neither copy went through: tell the form, so it can ask the visitor to try again.
  if (!dbSaved && !emailSent) return NextResponse.json({ ok: false }, { status: 502 });
  return NextResponse.json({ ok: true, database: dbSaved });
}
