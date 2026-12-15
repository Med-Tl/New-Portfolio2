/*
# Revoke public read on contact_messages

1. Modified Tables
- `contact_messages`: removed the public SELECT grant and policy. Messages are now
  write-only for visitors: anyone can send a message, nobody can read them through
  the public site (only the owner via the dashboard/service role).

2. Security
- Revoke SELECT from anon and authenticated.
- Drop the "anon_select_inserted_contact_messages" policy.
- The frontend checks the insert for errors instead of reading the row back.
*/

REVOKE SELECT ON contact_messages FROM anon, authenticated;

DROP POLICY IF EXISTS "anon_select_inserted_contact_messages" ON contact_messages;
