/*
# Create contact_messages table

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key)
  - `name` (text, not null) - sender name from the portfolio contact form
  - `email` (text, not null) - sender email for reply
  - `subject` (text, not null) - message subject line
  - `message` (text, not null) - message body
  - `created_at` (timestamptz) - when the message was sent

2. Security
- Enable RLS on `contact_messages`.
- Grant INSERT to `anon` and `authenticated` so visitors can send messages.
- Grant SELECT to `anon` and `authenticated` so the form can confirm the insert by reading back the new row.
- Add an INSERT policy allowing anyone (portfolio is a public site) with length validation.
- No UPDATE or DELETE policies: messages are immutable once sent.

3. Notes
- Single-tenant public portfolio: no sign-in screen, no user_id column.
- Messages are write-only from the visitor's perspective; there is intentionally no
  public read access beyond the inserted row confirmation.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT SELECT (id, created_at), INSERT (name, email, subject, message) ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_contact_messages" ON contact_messages;
CREATE POLICY "anon_insert_contact_messages"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(name) BETWEEN 2 AND 120
  AND length(email) BETWEEN 5 AND 254
  AND length(subject) BETWEEN 3 AND 200
  AND length(message) BETWEEN 10 AND 5000
);

DROP POLICY IF EXISTS "anon_select_inserted_contact_messages" ON contact_messages;
CREATE POLICY "anon_select_inserted_contact_messages"
ON contact_messages FOR SELECT
TO anon, authenticated
USING (true);
