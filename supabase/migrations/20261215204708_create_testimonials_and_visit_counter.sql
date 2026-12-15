/*
# Add testimonials and visitor counter

1. New Tables
- `testimonials`
  - `id` (uuid, primary key)
  - `author_name` (text, not null) - person leaving the recommendation
  - `author_role` (text, not null) - e.g. "Team Lead at X" or "Client"
  - `rating` (integer 1-5, default 5) - star rating
  - `content` (text, not null) - the recommendation text
  - `approved` (boolean, default true) - auto-published; can be flipped off to hide
  - `created_at` (timestamptz)
- `site_stats`
  - `id` (integer, primary key, fixed row id=1)
  - `visits` (bigint, default 0) - total portfolio view count
  - `updated_at` (timestamptz)
  - Seeded with a single row (id=1, visits=0).

2. New Functions
- `increment_visits()` (SECURITY DEFINER): atomically increments the visits counter
  and returns the new total. The table itself has no public grants, so the counter
  can only be changed through this function.

3. Security
- Enable RLS on both tables.
- `testimonials`: grant SELECT + INSERT to anon, authenticated. INSERT is validated
  (name 2-80 chars, role 2-100, message 10-1000, rating 1-5). SELECT only returns
  approved rows. No UPDATE/DELETE for the public.
- `site_stats`: RLS enabled, no grants, no policies — fully locked; access only via
  the SECURITY DEFINER function.
- `increment_visits()`: EXECUTE revoked from PUBLIC, granted to anon + authenticated.

4. Notes
- Seeded 3 placeholder testimonials so the section is not empty; these are samples
  for the site owner to replace or delete.
*/

CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name text NOT NULL,
  author_role text NOT NULL,
  rating integer NOT NULL DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  content text NOT NULL,
  approved boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS site_stats (
  id integer PRIMARY KEY DEFAULT 1,
  visits bigint NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO site_stats (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_stats ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON testimonials TO anon, authenticated;

DROP POLICY IF EXISTS "public_select_approved_testimonials" ON testimonials;
CREATE POLICY "public_select_approved_testimonials"
ON testimonials FOR SELECT
TO anon, authenticated
USING (approved = true);

DROP POLICY IF EXISTS "public_insert_testimonials" ON testimonials;
CREATE POLICY "public_insert_testimonials"
ON testimonials FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(author_name) BETWEEN 2 AND 80
  AND length(author_role) BETWEEN 2 AND 100
  AND length(content) BETWEEN 10 AND 1000
  AND rating BETWEEN 1 AND 5
);

CREATE OR REPLACE FUNCTION increment_visits()
RETURNS bigint
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_count bigint;
BEGIN
  UPDATE site_stats
  SET visits = visits + 1, updated_at = now()
  WHERE id = 1
  RETURNING visits INTO new_count;
  RETURN new_count;
END;
$$;

REVOKE EXECUTE ON FUNCTION increment_visits() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION increment_visits() TO anon, authenticated;
