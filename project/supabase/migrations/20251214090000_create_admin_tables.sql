-- Migration: create admin-related tables
-- Timestamp: 2025-12-14 09:00:00

-- Pastikan ekstensi untuk UUID tersedia (jalankan sekali jika perlu)
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Table: campaigns (kampanye fundraising)
CREATE TABLE IF NOT EXISTS campaigns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  short_description text,
  description text,
  goal_amount numeric(14,2) NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'draft', -- draft|active|paused|closed
  start_date timestamptz,
  end_date timestamptz,
  created_by uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_campaigns_status ON campaigns(status);
CREATE INDEX IF NOT EXISTS idx_campaigns_start_date ON campaigns(start_date);

-- Table: activities (kegiatan / event)
CREATE TABLE IF NOT EXISTS activities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE,
  description text,
  location text,
  start_time timestamptz,
  end_time timestamptz,
  is_public boolean NOT NULL DEFAULT true,
  created_by uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_activities_start_time ON activities(start_time);

-- Table: gallery_photos (foto galeri terkait activity atau campaign)
CREATE TABLE IF NOT EXISTS gallery_photos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  activity_id uuid REFERENCES activities(id) ON DELETE SET NULL,
  campaign_id uuid REFERENCES campaigns(id) ON DELETE SET NULL,
  file_url text NOT NULL,
  thumbnail_url text,
  caption text,
  uploaded_by uuid REFERENCES users(id) ON DELETE SET NULL,
  uploaded_at timestamptz NOT NULL DEFAULT now(),
  metadata jsonb DEFAULT '{}'::jsonb,
  is_featured boolean NOT NULL DEFAULT false
);
CREATE INDEX IF NOT EXISTS idx_gallery_by_activity ON gallery_photos(activity_id);
CREATE INDEX IF NOT EXISTS idx_gallery_by_campaign ON gallery_photos(campaign_id);

-- Table: santri_registrations (pendaftaran santri)
CREATE TABLE IF NOT EXISTS santri_registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  birth_date date,
  gender text,
  address text,
  guardian_name text,
  guardian_phone text,
  email text,
  applied_at timestamptz NOT NULL DEFAULT now(),
  status text NOT NULL DEFAULT 'pending', -- pending|accepted|rejected
  processed_by uuid REFERENCES users(id) ON DELETE SET NULL,
  processed_at timestamptz,
  documents jsonb DEFAULT '[]'::jsonb,
  notes text
);
CREATE INDEX IF NOT EXISTS idx_santri_status ON santri_registrations(status);
CREATE INDEX IF NOT EXISTS idx_santri_applied_at ON santri_registrations(applied_at);

-- Table: financial_reports (upload laporan keuangan)
CREATE TABLE IF NOT EXISTS financial_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  period_start date,
  period_end date,
  file_url text NOT NULL,
  amount numeric(14,2) DEFAULT 0,
  uploaded_by uuid REFERENCES users(id) ON DELETE SET NULL,
  uploaded_at timestamptz NOT NULL DEFAULT now(),
  status text NOT NULL DEFAULT 'uploaded', -- uploaded|reviewed|published
  notes text,
  metadata jsonb DEFAULT '{}'::jsonb
);
CREATE INDEX IF NOT EXISTS idx_finreports_period ON financial_reports(period_start, period_end);

-- Table: admin_activity_logs (audit log untuk admin)
CREATE TABLE IF NOT EXISTS admin_activity_logs (
  id bigserial PRIMARY KEY,
  admin_id uuid REFERENCES users(id) ON DELETE SET NULL,
  action text NOT NULL,
  resource_type text,
  resource_id uuid,
  ip_address inet,
  user_agent text,
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_admin_logs_admin ON admin_activity_logs(admin_id);
CREATE INDEX IF NOT EXISTS idx_admin_logs_action ON admin_activity_logs(action);

-- OPTIONAL: donations/transactions table direkomendasikan jika belum ada
-- Contoh singkat (jika diperlukan):
-- CREATE TABLE donations (
--   id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
--   campaign_id uuid REFERENCES campaigns(id) ON DELETE SET NULL,
--   donor_id uuid REFERENCES users(id) ON DELETE SET NULL,
--   amount numeric(14,2) NOT NULL,
--   donated_at timestamptz NOT NULL DEFAULT now(),
--   metadata jsonb DEFAULT '{}'::jsonb
-- );

-- Saran: aktifkan Row Level Security (RLS) dan policies untuk membatasi akses
