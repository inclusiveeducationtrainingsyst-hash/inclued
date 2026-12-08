/* IncluEd Admin — Supabase connection settings
   1. Create a project at https://supabase.com
   2. Run sql/schema.sql, then sql/seed.sql (optional demo data), in the
      Supabase SQL Editor.
   3. Create your admin sign-in: Authentication → Users → Add user
      (email + password). That's what you'll log in with here.
   4. Paste your Project URL and anon public key below
      (Project Settings → API).
*/

const SUPABASE_URL = 'https://kkatwyyaeptyuvgwhjiw.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_ecvPCeVei0OYcuuH3RkG6g_VHEvC8Zf';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { detectSessionInUrl: true }
});
