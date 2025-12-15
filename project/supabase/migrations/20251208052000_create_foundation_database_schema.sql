/*
  # Yayasan Rumah Qur'an "Binar Cahaya" - Complete Database Schema

  ## Overview
  This migration creates the complete database structure for the foundation's website,
  including user management, student admissions, donations, activities, and financial reporting.

  ## New Tables

  ### 1. users
  Core user table for admin, staff, and donors
  - `id` (uuid, primary key) - Unique user identifier
  - `email` (text, unique) - User email
  - `full_name` (text) - User's full name
  - `role` (text) - Role: 'admin', 'staff', 'donor'
  - `phone` (text) - Contact number
  - `created_at` (timestamptz) - Registration timestamp

  ### 2. students
  Student information
  - `id` (uuid, primary key)
  - `full_name` (text) - Student's full name
  - `nickname` (text) - Preferred name
  - `date_of_birth` (date) - Birth date
  - `gender` (text) - 'male' or 'female'
  - `address` (text) - Residential address
  - `previous_education` (text) - Educational background
  - `status` (text) - 'pending', 'accepted', 'rejected', 'active', 'graduated'
  - `created_at` (timestamptz)

  ### 3. parents
  Parent/guardian information
  - `id` (uuid, primary key)
  - `student_id` (uuid, foreign key) - Reference to students
  - `father_name` (text)
  - `father_occupation` (text)
  - `father_phone` (text)
  - `mother_name` (text)
  - `mother_occupation` (text)
  - `mother_phone` (text)
  - `guardian_email` (text)
  - `created_at` (timestamptz)

  ### 4. admissions
  Admission applications
  - `id` (uuid, primary key)
  - `student_id` (uuid, foreign key)
  - `parent_id` (uuid, foreign key)
  - `admission_year` (integer) - Year of admission
  - `program_type` (text) - Type of program
  - `status` (text) - Application status
  - `notes` (text) - Admin notes
  - `submitted_at` (timestamptz)
  - `reviewed_at` (timestamptz)
  - `reviewed_by` (uuid) - Admin who reviewed

  ### 5. documents
  Uploaded documents for admissions and reports
  - `id` (uuid, primary key)
  - `entity_type` (text) - 'admission', 'report', 'activity'
  - `entity_id` (uuid) - Reference to related entity
  - `document_type` (text) - Type of document
  - `file_name` (text) - Original file name
  - `file_url` (text) - Storage URL
  - `file_size` (integer) - File size in bytes
  - `uploaded_by` (uuid) - User who uploaded
  - `uploaded_at` (timestamptz)

  ### 6. campaigns
  Fundraising campaigns
  - `id` (uuid, primary key)
  - `title` (text) - Campaign title
  - `slug` (text, unique) - URL-friendly identifier
  - `description` (text) - Campaign description
  - `target_amount` (numeric) - Fundraising target
  - `current_amount` (numeric) - Amount raised
  - `start_date` (date) - Campaign start
  - `end_date` (date) - Campaign end
  - `status` (text) - 'draft', 'active', 'completed', 'archived'
  - `image_url` (text) - Campaign image
  - `created_by` (uuid)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 7. donations
  Donation records
  - `id` (uuid, primary key)
  - `campaign_id` (uuid, foreign key) - Related campaign
  - `donor_name` (text) - Donor's name
  - `donor_email` (text) - Donor's email
  - `donor_phone` (text) - Donor's phone
  - `amount` (numeric) - Donation amount
  - `payment_method` (text) - Payment method used
  - `payment_status` (text) - 'pending', 'completed', 'failed'
  - `transaction_id` (text) - Payment transaction ID
  - `receipt_url` (text) - Receipt file URL
  - `is_anonymous` (boolean) - Anonymous donation flag
  - `message` (text) - Donor's message
  - `donated_at` (timestamptz)

  ### 8. activities
  Foundation activities and events
  - `id` (uuid, primary key)
  - `title` (text) - Activity title
  - `slug` (text, unique) - URL-friendly identifier
  - `description` (text) - Activity description
  - `activity_date` (date) - Date of activity
  - `location` (text) - Activity location
  - `status` (text) - 'upcoming', 'ongoing', 'completed'
  - `thumbnail_url` (text) - Activity thumbnail
  - `created_by` (uuid)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 9. gallery_photos
  Photo gallery for activities
  - `id` (uuid, primary key)
  - `activity_id` (uuid, foreign key) - Related activity
  - `photo_url` (text) - Photo storage URL
  - `caption` (text) - Photo caption
  - `display_order` (integer) - Sort order
  - `uploaded_by` (uuid)
  - `uploaded_at` (timestamptz)

  ### 10. financial_reports
  Financial transparency reports
  - `id` (uuid, primary key)
  - `title` (text) - Report title
  - `report_period` (text) - Period covered (e.g., "Q1 2024")
  - `report_type` (text) - 'quarterly', 'annual', 'special'
  - `file_url` (text) - PDF file URL
  - `total_income` (numeric) - Total income in period
  - `total_expense` (numeric) - Total expenses
  - `summary` (text) - Brief summary
  - `published_at` (timestamptz)
  - `created_by` (uuid)

  ### 11. disbursement_reports
  Donation disbursement tracking
  - `id` (uuid, primary key)
  - `campaign_id` (uuid, foreign key)
  - `title` (text) - Disbursement title
  - `description` (text) - Details of disbursement
  - `amount` (numeric) - Amount disbursed
  - `disbursed_date` (date) - Disbursement date
  - `recipient` (text) - Who received the funds
  - `proof_url` (text) - Supporting documents URL
  - `created_by` (uuid)
  - `created_at` (timestamptz)

  ### 12. admin_actions
  Admin activity logging
  - `id` (uuid, primary key)
  - `user_id` (uuid, foreign key) - Admin who performed action
  - `action_type` (text) - Type of action
  - `entity_type` (text) - What was affected
  - `entity_id` (uuid) - ID of affected entity
  - `description` (text) - Action description
  - `ip_address` (text) - IP address
  - `created_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - Create policies for authenticated users
  - Public read access for campaigns, activities, reports
  - Admin-only write access for sensitive data
*/

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  full_name text NOT NULL,
  role text NOT NULL DEFAULT 'donor',
  phone text,
  created_at timestamptz DEFAULT now()
);

-- Create students table
CREATE TABLE IF NOT EXISTS students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  nickname text,
  date_of_birth date NOT NULL,
  gender text NOT NULL,
  address text NOT NULL,
  previous_education text,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

-- Create parents table
CREATE TABLE IF NOT EXISTS parents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid REFERENCES students(id) ON DELETE CASCADE,
  father_name text,
  father_occupation text,
  father_phone text,
  mother_name text,
  mother_occupation text,
  mother_phone text,
  guardian_email text,
  created_at timestamptz DEFAULT now()
);

-- Create admissions table
CREATE TABLE IF NOT EXISTS admissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid REFERENCES students(id) ON DELETE CASCADE,
  parent_id uuid REFERENCES parents(id) ON DELETE CASCADE,
  admission_year integer NOT NULL,
  program_type text NOT NULL,
  status text DEFAULT 'pending',
  notes text,
  submitted_at timestamptz DEFAULT now(),
  reviewed_at timestamptz,
  reviewed_by uuid REFERENCES users(id)
);

-- Create documents table
CREATE TABLE IF NOT EXISTS documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type text NOT NULL,
  entity_id uuid NOT NULL,
  document_type text NOT NULL,
  file_name text NOT NULL,
  file_url text NOT NULL,
  file_size integer,
  uploaded_by uuid REFERENCES users(id),
  uploaded_at timestamptz DEFAULT now()
);

-- Create campaigns table
CREATE TABLE IF NOT EXISTS campaigns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text NOT NULL,
  target_amount numeric(15,2) DEFAULT 0,
  current_amount numeric(15,2) DEFAULT 0,
  start_date date NOT NULL,
  end_date date,
  status text DEFAULT 'draft',
  image_url text,
  created_by uuid REFERENCES users(id),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create donations table
CREATE TABLE IF NOT EXISTS donations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id uuid REFERENCES campaigns(id) ON DELETE SET NULL,
  donor_name text NOT NULL,
  donor_email text,
  donor_phone text,
  amount numeric(15,2) NOT NULL,
  payment_method text NOT NULL,
  payment_status text DEFAULT 'pending',
  transaction_id text,
  receipt_url text,
  is_anonymous boolean DEFAULT false,
  message text,
  donated_at timestamptz DEFAULT now()
);

-- Create activities table
CREATE TABLE IF NOT EXISTS activities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text NOT NULL,
  activity_date date NOT NULL,
  location text,
  status text DEFAULT 'upcoming',
  thumbnail_url text,
  created_by uuid REFERENCES users(id),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create gallery_photos table
CREATE TABLE IF NOT EXISTS gallery_photos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  activity_id uuid REFERENCES activities(id) ON DELETE CASCADE,
  photo_url text NOT NULL,
  caption text,
  display_order integer DEFAULT 0,
  uploaded_by uuid REFERENCES users(id),
  uploaded_at timestamptz DEFAULT now()
);

-- Create financial_reports table
CREATE TABLE IF NOT EXISTS financial_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  report_period text NOT NULL,
  report_type text NOT NULL,
  file_url text NOT NULL,
  total_income numeric(15,2) DEFAULT 0,
  total_expense numeric(15,2) DEFAULT 0,
  summary text,
  published_at timestamptz DEFAULT now(),
  created_by uuid REFERENCES users(id)
);

-- Create disbursement_reports table
CREATE TABLE IF NOT EXISTS disbursement_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id uuid REFERENCES campaigns(id) ON DELETE SET NULL,
  title text NOT NULL,
  description text NOT NULL,
  amount numeric(15,2) NOT NULL,
  disbursed_date date NOT NULL,
  recipient text NOT NULL,
  proof_url text,
  created_by uuid REFERENCES users(id),
  created_at timestamptz DEFAULT now()
);

-- Create admin_actions table
CREATE TABLE IF NOT EXISTS admin_actions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  action_type text NOT NULL,
  entity_type text,
  entity_id uuid,
  description text NOT NULL,
  ip_address text,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE parents ENABLE ROW LEVEL SECURITY;
ALTER TABLE admissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE donations ENABLE ROW LEVEL SECURITY;
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE financial_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE disbursement_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_actions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for campaigns (public read, admin write)
CREATE POLICY "Public can view active campaigns"
  ON campaigns FOR SELECT
  TO anon
  USING (status = 'active');

CREATE POLICY "Authenticated users can view all campaigns"
  ON campaigns FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can manage campaigns"
  ON campaigns FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role IN ('admin', 'staff')
    )
  );

-- RLS Policies for donations (donors can insert, admins can manage)
CREATE POLICY "Anyone can create donations"
  ON donations FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Donors can view own donations"
  ON donations FOR SELECT
  TO authenticated
  USING (donor_email = (SELECT email FROM users WHERE id = auth.uid()));

CREATE POLICY "Admins can view all donations"
  ON donations FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role IN ('admin', 'staff')
    )
  );

CREATE POLICY "Admins can update donations"
  ON donations FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role IN ('admin', 'staff')
    )
  );

-- RLS Policies for activities (public read, admin write)
CREATE POLICY "Public can view completed activities"
  ON activities FOR SELECT
  TO anon
  USING (status = 'completed' OR status = 'ongoing');

CREATE POLICY "Authenticated can view all activities"
  ON activities FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can manage activities"
  ON activities FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role IN ('admin', 'staff')
    )
  );

-- RLS Policies for gallery_photos (public read, admin write)
CREATE POLICY "Public can view gallery photos"
  ON gallery_photos FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can manage gallery photos"
  ON gallery_photos FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role IN ('admin', 'staff')
    )
  );

-- RLS Policies for financial_reports (public read, admin write)
CREATE POLICY "Public can view published financial reports"
  ON financial_reports FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can manage financial reports"
  ON financial_reports FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role IN ('admin', 'staff')
    )
  );

-- RLS Policies for disbursement_reports (public read, admin write)
CREATE POLICY "Public can view disbursement reports"
  ON disbursement_reports FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can manage disbursement reports"
  ON disbursement_reports FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role IN ('admin', 'staff')
    )
  );

-- RLS Policies for admissions (applicants can create, admin can manage)
CREATE POLICY "Anyone can submit admissions"
  ON admissions FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can view all admissions"
  ON admissions FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role IN ('admin', 'staff')
    )
  );

CREATE POLICY "Admins can update admissions"
  ON admissions FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role IN ('admin', 'staff')
    )
  );

-- RLS Policies for students (admin only)
CREATE POLICY "Admins can manage students"
  ON students FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role IN ('admin', 'staff')
    )
  );

-- RLS Policies for parents (admin only)
CREATE POLICY "Admins can manage parents"
  ON parents FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role IN ('admin', 'staff')
    )
  );

-- RLS Policies for documents (contextual access)
CREATE POLICY "Admins can manage all documents"
  ON documents FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role IN ('admin', 'staff')
    )
  );

-- RLS Policies for users (admin only, users can view own)
CREATE POLICY "Users can view own profile"
  ON users FOR SELECT
  TO authenticated
  USING (id = auth.uid());

CREATE POLICY "Admins can manage users"
  ON users FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'admin'
    )
  );

-- RLS Policies for admin_actions (admin read only)
CREATE POLICY "Admins can view admin actions"
  ON admin_actions FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'admin'
    )
  );

CREATE POLICY "System can log admin actions"
  ON admin_actions FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_campaigns_status ON campaigns(status);
CREATE INDEX IF NOT EXISTS idx_campaigns_slug ON campaigns(slug);
CREATE INDEX IF NOT EXISTS idx_donations_campaign ON donations(campaign_id);
CREATE INDEX IF NOT EXISTS idx_donations_status ON donations(payment_status);
CREATE INDEX IF NOT EXISTS idx_activities_status ON activities(status);
CREATE INDEX IF NOT EXISTS idx_activities_slug ON activities(slug);
CREATE INDEX IF NOT EXISTS idx_gallery_activity ON gallery_photos(activity_id);
CREATE INDEX IF NOT EXISTS idx_admissions_status ON admissions(status);
CREATE INDEX IF NOT EXISTS idx_documents_entity ON documents(entity_type, entity_id);

-- Insert sample admin user (password should be set via Supabase Auth)
INSERT INTO users (email, full_name, role, phone) 
VALUES ('admin@binarcahaya.org', 'Administrator', 'admin', '081234567890')
ON CONFLICT (email) DO NOTHING;