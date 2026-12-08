import { createClient } from '@supabase/supabase-js';

// ── Paste your Supabase project URL here (Project Settings → API) ──
const SUPABASE_URL = 'YOUR-SUPABASE-PROJECT-URL';

// ── Paste your Supabase anon (public) key here (Project Settings → API) ──
const SUPABASE_PUBLIC_KEY = 'YOUR-SUPABASE-PUBLIC-ANON-KEY';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLIC_KEY);
