import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { notifyEmail, resendKey, supabaseKey, supabaseUrl } from "@/lib/env";

/**
 * Runs once a day (see vercel.json) so the free Supabase project is never idle for a week and paused.
 * You can also open /api/keepalive in a browser to check that saving can work.
 * It reads nothing private: it only counts rows (the public key cannot see them) and reports yes or no.
 */
export const dynamic = "force-dynamic";

export async function GET() {
  const url = supabaseUrl();
  const key = supabaseKey();
  const report = {
    keysPresent: { supabaseUrl: !!url, supabaseKey: !!key, resendKey: !!resendKey(), notifyEmail: !!notifyEmail() },
    // Names only, never values: shows which settings this deployment can see.
    settingNamesSeen: Object.keys(process.env).filter((k) => /SUPABASE|RESEND|ENQUIRY|GA_ID|SITE_URL|VERCEL_ENV/.test(k)).sort(),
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
