-- IncluEd Admin — Supabase schema
-- Run this once in the Supabase SQL Editor (Project → SQL Editor → New query).

create table if not exists teachers (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null,
  school text,
  role text,
  created_at timestamptz not null default now()
);

create table if not exists categories (
  id bigint generated always as identity primary key,
  slug text not null,
  title text not null,
  icon text not null default 'fa-book',
  color text not null default '#17478F',
  created_at timestamptz not null default now()
);

create table if not exists modules (
  id bigint generated always as identity primary key,
  category_id bigint not null references categories(id) on delete cascade,
  title text not null,
  order_num int not null default 1
);

create table if not exists activities (
  id bigint generated always as identity primary key,
  category_id bigint not null references categories(id) on delete cascade,
  title text not null,
  order_num int not null default 1
);

create table if not exists quiz_questions (
  id bigint generated always as identity primary key,
  category_id bigint not null references categories(id) on delete cascade,
  question text not null,
  options jsonb not null default '[]',
  correct_index int not null default 0
);

create table if not exists teacher_enrollments (
  id bigint generated always as identity primary key,
  teacher_id bigint not null references teachers(id) on delete cascade,
  category_id bigint not null references categories(id) on delete cascade
);

create table if not exists teacher_module_progress (
  id bigint generated always as identity primary key,
  teacher_id bigint not null references teachers(id) on delete cascade,
  module_id bigint not null references modules(id) on delete cascade
);

create table if not exists teacher_quiz_attempts (
  id bigint generated always as identity primary key,
  teacher_id bigint not null references teachers(id) on delete cascade,
  category_id bigint not null references categories(id) on delete cascade,
  score int not null default 0,
  passed int not null default 0,
  taken_at timestamptz not null default now()
);

create table if not exists assessment_questions (
  id bigint generated always as identity primary key,
  category_id bigint not null references categories(id) on delete cascade,
  question text not null,
  type text not null check (type in ('yesno','scale')),
  order_num int not null default 1
);

create table if not exists assessment_attempts (
  id bigint generated always as identity primary key,
  teacher_id bigint not null references teachers(id) on delete cascade,
  category_id bigint references categories(id) on delete set null,
  percentage int not null default 0,
  taken_at timestamptz not null default now()
);

create table if not exists assessment_answers (
  id bigint generated always as identity primary key,
  attempt_id bigint not null references assessment_attempts(id) on delete cascade,
  question_id bigint not null references assessment_questions(id) on delete cascade,
  answer_value text not null
);

create table if not exists live_events (
  id bigint generated always as identity primary key,
  title text not null,
  category text not null default 'Seminar',
  description text,
  speaker text,
  speaker_bio text,
  event_date date not null,
  event_time text,
  duration text,
  venue text,
  meeting_link text,
  capacity int not null default 40,
  materials jsonb not null default '[]',
  created_at timestamptz not null default now()
);

create table if not exists event_registrations (
  id bigint generated always as identity primary key,
  event_id bigint not null references live_events(id) on delete cascade,
  teacher_id bigint not null references teachers(id) on delete cascade,
  attended int not null default 0,
  certified int not null default 0,
  registered_at timestamptz not null default now()
);

create table if not exists certificates (
  id bigint generated always as identity primary key,
  teacher_id bigint not null references teachers(id) on delete cascade,
  category_id bigint references categories(id) on delete set null,
  event_id bigint references live_events(id) on delete set null,
  type text not null check (type in ('seminar','event')),
  score int,
  issued_at timestamptz not null default now()
);

-- Row Level Security: only signed-in Supabase Auth users (this admin panel's
-- login) may read or write. The anon key alone grants nothing.
alter table teachers enable row level security;
alter table categories enable row level security;
alter table modules enable row level security;
alter table activities enable row level security;
alter table quiz_questions enable row level security;
alter table teacher_enrollments enable row level security;
alter table teacher_module_progress enable row level security;
alter table teacher_quiz_attempts enable row level security;
alter table assessment_questions enable row level security;
alter table assessment_attempts enable row level security;
alter table assessment_answers enable row level security;
alter table live_events enable row level security;
alter table event_registrations enable row level security;
alter table certificates enable row level security;

do $$
declare t text;
begin
  for t in select unnest(array[
    'teachers','categories','modules','activities','quiz_questions',
    'teacher_enrollments','teacher_module_progress','teacher_quiz_attempts',
    'assessment_questions','assessment_attempts','assessment_answers',
    'live_events','event_registrations','certificates'
  ])
  loop
     execute format(
       'create policy "authenticated full access" on %I for all using (auth.role() = ''authenticated'') with check (auth.role() = ''authenticated'');',
       t
     );
   end loop;
end $$;

create table if not exists notes (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users on delete cascade,
  title text,
  content text,
  created_at timestamptz not null default now(),
  updated_at timestamptz
);

create index if not exists notes_user_id_idx on notes (user_id);

alter table notes enable row level security;
create policy "Users can read and manage their own notes"
  on notes for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
