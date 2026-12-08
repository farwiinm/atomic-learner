import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

/**
 * Runs once a day (see vercel.json) so the free Supabase project is never idle for a week and paused.
 * You can also open /api/keepalive in a browser to check that saving can work.
 * It reads nothing private: it only counts rows (the public key cannot see them) and reports yes or no.
 */
export const dynamic = "force-dynamic";

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const report = {
    keysPresent: { supabaseUrl: !!url, supabaseKey: !!key, resendKey: !!process.env.RESEND_API_KEY, notifyEmail: !!process.env.ENQUIRY_NOTIFY_EMAIL },
    supabase: { reachable: false, error: null as string | null },
  };
  if (url && key) {
    try {
      const supabase = createClient(url, key, { auth: { persistSession: false } });
      const { error } = await supabase.from("enquiries").select("id", { count: "exact", head: true });
      if (error) report.supabase.error = error.message;
      else report.supabase.reachable = true;
    } catch (e) {
      report.supabase.error = e instanceof Error ? e.message : "unknown error";
    }
  }
  return NextResponse.json(report);
}
