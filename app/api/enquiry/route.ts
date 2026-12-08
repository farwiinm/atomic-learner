import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { notifyEmail, resendKey, supabaseKey, supabaseUrl } from "@/lib/env";

/**
 * Saves a Book page enquiry in the background (Supabase and an email copy).
 * The visitor is already on their way to WhatsApp, so this never blocks them
 * and a failure here is only logged.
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

  const row = {
    name: s("studentName", 60), // student first name or initials only
    contact_role: "parent",
    whatsapp: s("contact", 40),
    email: s("email", 120),
    country: s("country", 40),
    syllabus: s("board", 40),
    level: s("grade", 20),
    subjects: [s("subject", 40)],
    mode: "online",
    preferred_times: null as string | null,
    time_zone: null as string | null,
    exam_session: null as string | null,
    heard_from: s("page", 40) || null, // page code the form was sent from
    consent: true,
  };

  const valid =
    row.name.length >= 1 &&
    row.whatsapp.replace(/\D/g, "").length >= 7 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email) &&
    row.country.length >= 2 &&
    BOARDS.includes(row.syllabus) &&
    GRADES.includes(row.level) &&
    row.subjects[0].length > 0;
  if (!valid) return NextResponse.json({ ok: false }, { status: 400 });

  let dbStatus = "NOT SAVED: Supabase keys are missing on the server";
  const url = supabaseUrl();
  const key = supabaseKey();
  if (url && key) {
    try {
      const supabase = createClient(url, key, { auth: { persistSession: false } });
      const { error } = await supabase.from("enquiries").insert(row);
      if (error) {
        console.error("enquiry save failed:", error.message);
        dbStatus = `NOT SAVED: ${error.message}`;
      } else dbStatus = "saved";
    } catch (e) {
      console.error("enquiry save error:", e);
      dbStatus = `NOT SAVED: ${e instanceof Error ? e.message : "unknown error"}`;
    }
  }

  const resendApiKey = resendKey();
  const notifyTo = notifyEmail();
  if (resendApiKey && notifyTo) {
    try {
      const text = [
        "New website enquiry (also sent to WhatsApp)",
        `Database: ${dbStatus}`,
        "",
        `Student: ${row.name}`,
        `Contact: ${row.whatsapp}`,
        `Email: ${row.email}`,
        `Country: ${row.country}`,
        `Board: ${row.syllabus}`,
        `Grade: ${row.level}`,
        `Subject: ${row.subjects[0]}`,
        `Came from page: ${row.heard_from ?? "-"}`,
      ].join("\n");
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendApiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.RESEND_FROM || "Tandem Learner <onboarding@resend.dev>",
          to: [notifyTo],
          reply_to: row.email,
          subject: `Website enquiry: ${row.level}, ${row.subjects[0]}, ${row.country}`,
          text,
        }),
      });
      if (!res.ok) console.error("enquiry email failed:", res.status);
    } catch (e) {
      console.error("enquiry email error:", e);
    }
  }
  return NextResponse.json({ ok: true, database: dbStatus === "saved" });
}
