export interface Campaign {
  id: string;
  title: string;
  slug: string;
  description: string;
  target_amount: number;
  current_amount: number;
  start_date: string;
  end_date: string | null;
  status: string;
  image_url: string | null;
  created_at: string;
}

export interface Donation {
  id: string;
  campaign_id: string | null;
  donor_name: string;
  donor_email: string | null;
  donor_phone: string | null;
  amount: number;
  payment_method: string;
  payment_status: string;
  transaction_id: string | null;
  receipt_url: string | null;
  is_anonymous: boolean;
  message: string | null;
  donated_at: string;
}

export interface Activity {
  id: string;
  title: string;
  slug: string;
  description: string;
  activity_date: string;
  location: string | null;
  status: string;
  thumbnail_url: string | null;
  created_at: string;
}

export interface GalleryPhoto {
  id: string;
  activity_id: string;
  photo_url: string;
  caption: string | null;
  display_order: number;
  uploaded_at: string;
}

export interface FinancialReport {
  id: string;
  title: string;
  report_period: string;
  report_type: string;
  file_url: string;
  total_income: number;
  total_expense: number;
  summary: string | null;
  published_at: string;
}

export interface Student {
  id: string;
  full_name: string;
  nickname: string | null;
  date_of_birth: string;
  gender: string;
  address: string;
  previous_education: string | null;
  status: string;
  created_at: string;
}

export interface Parent {
  id: string;
  student_id: string;
  father_name: string | null;
  father_occupation: string | null;
  father_phone: string | null;
  mother_name: string | null;
  mother_occupation: string | null;
  mother_phone: string | null;
  guardian_email: string | null;
  created_at: string;
}

export interface Admission {
  id: string;
  student_id: string;
  parent_id: string;
  admission_year: number;
  program_type: string;
  status: string;
  notes: string | null;
  submitted_at: string;
  reviewed_at: string | null;
  reviewed_by: string | null;
}
