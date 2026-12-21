-- ============================================================================
-- Padmasena Convention Center - Supabase PostgreSQL Schema
-- Run this script in the Supabase Dashboard -> SQL Editor.
-- Safe to re-run on existing databases (preserves all existing records).
-- Matches src/db/schema.ts (Drizzle ORM PostgreSQL schema).
-- ============================================================================

-- 1. Users table (synced from Firebase Auth / admin sessions)
CREATE TABLE IF NOT EXISTS public.users (
  id SERIAL PRIMARY KEY,
  uid TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user',
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- 2. Admin credentials table (scrypt-hashed username & password fallback/setup)
CREATE TABLE IF NOT EXISTS public.admin_credentials (
  id SERIAL PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  salt TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- 3. Booking enquiries table
CREATE TABLE IF NOT EXISTS public.booking_enquiries (
  id SERIAL PRIMARY KEY,
  reference_code TEXT NOT NULL UNIQUE,
  customer_name TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  event_date TEXT NOT NULL,
  event_dates TEXT NOT NULL,
  session TEXT NOT NULL DEFAULT 'FULL_DAY',
  event_type TEXT NOT NULL,
  hall_selection TEXT NOT NULL DEFAULT 'Main Hall (Hall 1)',
  expected_guests INTEGER NOT NULL DEFAULT 500,
  catering_preference TEXT NOT NULL DEFAULT 'NEED_ASSISTANCE',
  guest_room_requirement TEXT NOT NULL DEFAULT 'Decide Later',
  message TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'PENDING',
  user_id INTEGER REFERENCES public.users(id) ON DELETE SET NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Safe migrations for existing booking_enquiries tables (preserves existing data)
ALTER TABLE public.booking_enquiries
  ADD COLUMN IF NOT EXISTS hall_selection TEXT NOT NULL DEFAULT 'Main Hall (Hall 1)';

ALTER TABLE public.booking_enquiries
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP NOT NULL DEFAULT NOW();

-- Normalize casing on legacy status rows before enforcing constraint
UPDATE public.booking_enquiries
SET status = UPPER(TRIM(status))
WHERE UPPER(TRIM(status)) IN ('PENDING', 'CONFIRMED', 'REJECTED', 'CANCELLED')
  AND status IS DISTINCT FROM UPPER(TRIM(status));

-- Restrict booking status to supported lifecycle values
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'chk_booking_enquiries_status'
  ) THEN
    ALTER TABLE public.booking_enquiries
      ADD CONSTRAINT chk_booking_enquiries_status
      CHECK (status IN ('PENDING', 'CONFIRMED', 'REJECTED', 'CANCELLED'));
  END IF;
END $$;

-- Atomic non-reusable sequence for booking reference numbers (PSC-YYYY-00001)
CREATE SEQUENCE IF NOT EXISTS public.booking_reference_seq
  AS BIGINT
  START WITH 1
  INCREMENT BY 1
  NO CYCLE;

-- Sync sequence past any existing numeric suffix so existing reference numbers are never reused
DO $$
DECLARE
  max_existing BIGINT := 0;
  seq_last BIGINT := 0;
  seq_called BOOLEAN := FALSE;
BEGIN
  SELECT COALESCE(
    MAX(NULLIF(regexp_replace(reference_code, '^PSC-[0-9]{4}-', ''), '')::BIGINT),
    0
  )
  INTO max_existing
  FROM public.booking_enquiries
  WHERE reference_code ~ '^PSC-[0-9]{4}-[0-9]{1,8}$';

  SELECT last_value, is_called INTO seq_last, seq_called FROM public.booking_reference_seq;

  IF max_existing > 0 AND (NOT seq_called OR max_existing >= seq_last) THEN
    PERFORM setval('public.booking_reference_seq', max_existing, TRUE);
  END IF;
END $$;

-- Atomic helper function to mint the next unique booking reference number
CREATE OR REPLACE FUNCTION public.generate_booking_reference()
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  next_num BIGINT;
  ref_year TEXT;
BEGIN
  next_num := nextval('public.booking_reference_seq');
  ref_year := TO_CHAR(NOW(), 'YYYY');
  RETURN 'PSC-' || ref_year || '-' || LPAD(next_num::TEXT, 5, '0');
END;
$$;

-- Auto-update updated_at timestamp on booking updates
CREATE OR REPLACE FUNCTION public.set_booking_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_booking_enquiries_updated_at ON public.booking_enquiries;
CREATE TRIGGER trg_booking_enquiries_updated_at
  BEFORE UPDATE ON public.booking_enquiries
  FOR EACH ROW
  EXECUTE FUNCTION public.set_booking_updated_at();

-- 4. Contact enquiries table
CREATE TABLE IF NOT EXISTS public.contact_enquiries (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'UNREAD',
  submission_date TIMESTAMP NOT NULL DEFAULT NOW()
);

-- 5. Gallery images table
CREATE TABLE IF NOT EXISTS public.gallery_images (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  image_url TEXT NOT NULL,
  category TEXT NOT NULL,
  caption TEXT NOT NULL DEFAULT '',
  uploaded_by_id INTEGER REFERENCES public.users(id) ON DELETE SET NULL,
  upload_date TIMESTAMP NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- Helpful Indexes
-- ============================================================================
CREATE UNIQUE INDEX IF NOT EXISTS idx_booking_enquiries_reference_code
  ON public.booking_enquiries (reference_code);

CREATE INDEX IF NOT EXISTS idx_booking_enquiries_status
  ON public.booking_enquiries (status);

CREATE INDEX IF NOT EXISTS idx_booking_enquiries_event_date
  ON public.booking_enquiries (event_date);

CREATE INDEX IF NOT EXISTS idx_booking_enquiries_event_type
  ON public.booking_enquiries (event_type);

CREATE INDEX IF NOT EXISTS idx_booking_enquiries_hall_selection
  ON public.booking_enquiries (hall_selection);

CREATE INDEX IF NOT EXISTS idx_booking_enquiries_phone_number
  ON public.booking_enquiries (phone_number);

CREATE INDEX IF NOT EXISTS idx_booking_enquiries_created_at
  ON public.booking_enquiries (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_booking_enquiries_updated_at
  ON public.booking_enquiries (updated_at DESC);

CREATE INDEX IF NOT EXISTS idx_contact_enquiries_status
  ON public.contact_enquiries (status);

CREATE INDEX IF NOT EXISTS idx_contact_enquiries_submission_date
  ON public.contact_enquiries (submission_date DESC);

CREATE INDEX IF NOT EXISTS idx_gallery_images_category
  ON public.gallery_images (category);

CREATE INDEX IF NOT EXISTS idx_gallery_images_upload_date
  ON public.gallery_images (upload_date DESC);

-- ============================================================================
-- Row Level Security (RLS)
-- Enable RLS so tables in the `public` schema are not exposed to Supabase's
-- public PostgREST `anon` API. The Express backend connects directly to
-- PostgreSQL using your database connection string (`postgres` / service role),
-- which enforces server-side admin authentication and bypasses RLS cleanly.
-- ============================================================================
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_credentials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booking_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_images ENABLE ROW LEVEL SECURITY;

-- Explicitly revoke direct sequence execution from anon/public API roles when present
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon') THEN
    REVOKE ALL ON SEQUENCE public.booking_reference_seq FROM anon;
    REVOKE ALL ON FUNCTION public.generate_booking_reference() FROM anon;
  END IF;
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'authenticated') THEN
    REVOKE ALL ON SEQUENCE public.booking_reference_seq FROM authenticated;
    REVOKE ALL ON FUNCTION public.generate_booking_reference() FROM authenticated;
  END IF;
END $$;

-- Optional: Allow authenticated Supabase admin users (role = 'admin' in app_metadata)
-- to read/manage records if ever queried via Supabase Auth client.
DROP POLICY IF EXISTS "Admins full access bookings" ON public.booking_enquiries;
CREATE POLICY "Admins full access bookings"
  ON public.booking_enquiries
  FOR ALL
  TO authenticated
  USING (COALESCE((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin')
  WITH CHECK (COALESCE((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin');

DROP POLICY IF EXISTS "Admins full access contacts" ON public.contact_enquiries;
CREATE POLICY "Admins full access contacts"
  ON public.contact_enquiries
  FOR ALL
  TO authenticated
  USING (COALESCE((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin')
  WITH CHECK (COALESCE((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin');

DROP POLICY IF EXISTS "Public read gallery images" ON public.gallery_images;
CREATE POLICY "Public read gallery images"
  ON public.gallery_images
  FOR SELECT
  TO anon, authenticated
  USING (TRUE);

DROP POLICY IF EXISTS "Admins manage gallery images" ON public.gallery_images;
CREATE POLICY "Admins manage gallery images"
  ON public.gallery_images
  FOR ALL
  TO authenticated
  USING (COALESCE((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin')
  WITH CHECK (COALESCE((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin');
