-- IncluEd Admin — optional demo data.
-- Run AFTER schema.sql, on a fresh set of empty tables (ids are assigned in
-- insertion order below, so run this once, not repeatedly).

insert into categories (slug, title, icon, color) values
  ('fsl-basics', 'Basic Filipino Sign Language', 'fa-hands', '#17478F'),
  ('deaf-culture', 'Deaf Culture Awareness', 'fa-ear-deaf', '#D97B2A'),
  ('classroom-accom', 'Classroom Accommodation Strategies', 'fa-chalkboard-user', '#12805B'),
  ('assistive-tech', 'Assistive Technology in the Classroom', 'fa-laptop', '#7A4FBF');

insert into teachers (name, email, school, role) values
  ('Maria Santos', 'maria.santos@example.edu.ph', 'Sariaya Central Elementary', 'SPED Teacher'),
  ('Jonas Villareal', 'jonas.v@example.edu.ph', 'Lucena National High School', 'Homeroom Teacher'),
  ('Angeline Reyes', 'angeline.reyes@example.edu.ph', 'Cavite Deaf Learning Center', 'Guidance Counselor'),
  ('Paolo Cruz', 'paolo.cruz@example.edu.ph', 'Sariaya Central Elementary', 'SPED Teacher');

insert into modules (category_id, title, order_num) values
  (1, 'Fingerspelling & the FSL Alphabet', 1),
  (1, 'Everyday Classroom Signs', 2),
  (2, 'History of the Filipino Deaf Community', 1),
  (3, 'Visual Schedules & Seating', 1),
  (3, 'Captioning & Visual Aids', 2);

insert into activities (category_id, title, order_num) values
  (1, 'Practice: introduce yourself in FSL', 1),
  (3, 'Redesign a lesson plan for visual accessibility', 1);

insert into quiz_questions (category_id, question, options, correct_index) values
  (1, 'What does fingerspelling represent?', '["Letters of the alphabet","Whole words only","Numbers only","Emotions"]', 0),
  (1, 'FSL is primarily based on which sign language family?', '["British Sign Language","American Sign Language","Auslan","French Sign Language"]', 1),
  (3, 'A visual schedule mainly helps students with:', '["Predictability and routine","Physical fitness","Handwriting speed","Group sports"]', 0);

insert into teacher_enrollments (teacher_id, category_id) values
  (1, 1), (1, 3), (2, 1), (3, 2), (4, 1);

insert into teacher_module_progress (teacher_id, module_id) values
  (1, 1), (1, 2), (1, 4), (2, 1);

insert into teacher_quiz_attempts (teacher_id, category_id, score, passed, taken_at) values
  (1, 1, 100, 1, now() - interval '10 days'),
  (2, 1, 50, 0, now() - interval '4 days');

insert into assessment_questions (category_id, question, type, order_num) values
  (1, 'Are you familiar with basic FSL greetings?', 'yesno', 1),
  (1, 'Have you had a Deaf student in your class before?', 'yesno', 2),
  (1, 'How confident are you communicating with a Deaf student?', 'scale', 3),
  (3, 'Do you currently use visual aids in your lessons?', 'yesno', 1),
  (3, 'How confident are you adapting a lesson for accessibility?', 'scale', 2);

insert into assessment_attempts (teacher_id, category_id, percentage, taken_at) values
  (1, 1, 80, now() - interval '12 days'),
  (2, 1, 45, now() - interval '5 days'),
  (3, 1, 60, now() - interval '2 days');

insert into assessment_answers (attempt_id, question_id, answer_value) values
  (1, 1, 'yes'), (1, 2, 'no'), (1, 3, '4'),
  (2, 1, 'no'),  (2, 2, 'no'), (2, 3, '2'),
  (3, 1, 'yes'), (3, 2, 'yes'), (3, 3, '3');

insert into live_events (title, category, description, speaker, speaker_bio, event_date, event_time, duration, venue, meeting_link, capacity, materials) values
  ('Intro to FSL — Live Workshop', 'Workshop', 'A hands-on introduction to Filipino Sign Language basics for classroom teachers.', 'Liza Fernandez', 'FSL interpreter, 12 years experience', current_date + interval '9 days', '9:00 AM – 12:00 PM', '3 hours', 'Zoom', 'https://zoom.us/j/000000000', 40, '[{"label":"Workshop slides","link":"#"},{"label":"FSL alphabet chart","link":"#"}]'),
  ('Deaf Culture Awareness Seminar', 'Seminar', 'Understanding Deaf culture, identity, and community in the Philippine context.', 'Ramon Dizon', 'Advocate, Federation of the Deaf', current_date - interval '20 days', '1:00 PM – 4:00 PM', '3 hours', 'Sariaya Community Hall', '', 60, '[{"label":"Handout","link":"#"}]');

insert into event_registrations (event_id, teacher_id, attended, certified, registered_at) values
  (1, 1, 0, 0, now() - interval '6 days'),
  (1, 4, 0, 0, now() - interval '3 days'),
  (2, 3, 1, 1, now() - interval '38 days'),
  (2, 2, 1, 0, now() - interval '37 days');

insert into certificates (teacher_id, category_id, event_id, type, score, issued_at) values
  (3, null, 2, 'event', null, now() - interval '19 days'),
  (1, 1, null, 'seminar', 100, now() - interval '10 days');
