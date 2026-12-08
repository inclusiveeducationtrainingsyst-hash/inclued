# IncluEd Admin — Supabase setup

This admin panel is plain HTML/CSS/JS. It talks directly to a Supabase
project (hosted Postgres + auth) from the browser — there's no server of
your own to run.

## 1. Create a Supabase project
Go to https://supabase.com, create a free project, and wait for it to finish
provisioning.

## 2. Create the tables
In your project: **SQL Editor → New query**, paste the contents of
`sql/schema.sql`, and run it. This creates all 14 tables and locks them down
with Row Level Security so only a signed-in user can read or write.

Optional: also run `sql/seed.sql` afterwards to load the same demo data
(teachers, categories, a couple of live events, etc.) that was in the
localStorage version, so the panel isn't empty on first look.

## 3. Create your admin sign-in
Two ways to do this:

- **In the app:** open `auth/signup.html` and create an account with an
  email and password.
- **In Supabase directly:** Authentication → Users → Add user.

Either way, check **Authentication → Providers → Email → Confirm email**.
If it's turned on, a new signup can't sign in until it clicks the
confirmation link sent to its inbox — fine for production, but for local
testing you may want to turn it off (or just create the user directly in
the Supabase dashboard instead, which skips confirmation).

## 4. Connect the app to your project
Open `js/supabase-config.js` and replace the two placeholder values:

```js
const SUPABASE_URL = 'https://YOUR-PROJECT-REF.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR-ANON-PUBLIC-KEY';
```

Both are on **Project Settings → API** in Supabase. The anon key is safe to
ship in client-side code — it can't do anything by itself because RLS
requires a signed-in session for every table.

## 5. Open it
Open `index.html` in a browser (or host the folder anywhere static — GitHub
Pages, Netlify, etc.). It'll route you to the login page, and from there to
the dashboard once you sign in.

## Notes
- All data now lives in your Supabase Postgres database, not in the
  browser — it's shared across devices and browsers, unlike the earlier
  localStorage version.
- `quiz_questions.options` and `live_events.materials` are stored as JSON
  columns (`jsonb`), matching the arrays/objects the UI already works with.
- If you ever want to reset the demo data, truncate the tables in the SQL
  Editor and re-run `sql/seed.sql`.
