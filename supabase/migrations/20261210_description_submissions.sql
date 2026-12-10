-- Migration: Community Manga Description Submissions & Admin Approval Queue

-- 1. Add description_override column to manga_overrides so approved descriptions
-- load cleanly alongside existing overrides without extra joins.
ALTER TABLE public.manga_overrides
  ADD COLUMN IF NOT EXISTS description_override TEXT;

-- 2. Pending / Approved / Declined community description edit submissions
CREATE TABLE IF NOT EXISTS public.description_submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  manga_slug TEXT NOT NULL,
  manga_id INTEGER,
  manga_title TEXT NOT NULL,
  proposed_description TEXT NOT NULL,
  current_description TEXT,
  submitted_by_name TEXT NOT NULL DEFAULT 'Anonymous Reader',
  edit_reason TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'declined')),
  ip_address TEXT,
  reviewed_by UUID REFERENCES auth.users(id),
  reviewed_at TIMESTAMPTZ,
  review_note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_description_submissions_status_created
  ON public.description_submissions (status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_description_submissions_slug
  ON public.description_submissions (manga_slug, created_at DESC);

ALTER TABLE public.description_submissions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can submit description edits" ON public.description_submissions;
CREATE POLICY "Anyone can submit description edits" ON public.description_submissions
  FOR INSERT WITH CHECK (status = 'pending');

DROP POLICY IF EXISTS "Staff can manage description submissions" ON public.description_submissions;
CREATE POLICY "Staff can manage description submissions" ON public.description_submissions
  FOR ALL USING (public.is_staff(auth.uid()) OR current_setting('role', true) = 'service_role');

GRANT INSERT ON public.description_submissions TO anon, authenticated;
GRANT ALL ON public.description_submissions TO service_role;
