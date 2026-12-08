/**
 * Server settings for enquiries. Accepts the common names Supabase and Vercel use,
 * so a differently named key still works.
 */
export const supabaseUrl = () => process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;

export const supabaseKey = () =>
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  process.env.SUPABASE_PUBLISHABLE_KEY;

export const resendKey = () => process.env.RESEND_API_KEY;
export const notifyEmail = () => process.env.ENQUIRY_NOTIFY_EMAIL;
