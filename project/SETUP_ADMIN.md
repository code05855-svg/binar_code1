# Setup Admin User - Yayasan Rumah Qur'an Binar Cahaya

Untuk menggunakan dashboard admin, Anda perlu membuat user admin di Supabase.

## Langkah-langkah Setup Admin User:

### 1. Buka Supabase Dashboard

Buka Supabase Dashboard di: https://supabase.com/dashboard

### 2. Buka SQL Editor

Di dashboard Supabase, buka menu **SQL Editor**

### 3. Jalankan Script Berikut

```sql
-- Langkah 1: Buat admin user di Supabase Auth
-- (Ganti email dan password sesuai kebutuhan)

-- Catatan: Script ini harus dijalankan di SQL Editor Supabase
-- karena menggunakan fungsi internal Supabase

-- Buat user authentication terlebih dahulu melalui Supabase Dashboard:
-- 1. Buka Authentication > Users
-- 2. Klik "Add User" atau "Invite User"
-- 3. Masukkan email: admin@binarcahaya.org
-- 4. Masukkan password yang aman
-- 5. Centang "Auto Confirm User" jika ingin langsung aktif

-- Setelah user auth dibuat, update data di tabel users
-- Ganti 'admin@binarcahaya.org' dengan email yang Anda buat di step 1
UPDATE users
SET role = 'admin'
WHERE email = 'admin@binarcahaya.org';
```

## Cara Login Admin

1. Buka website di browser
2. Klik menu **Login Admin** di footer atau akses langsung ke `/admin/login`
3. Masukkan:
   - Email: `admin@binarcahaya.org` (atau email yang Anda buat)
   - Password: password yang Anda set saat membuat user
4. Klik **Masuk**

## Default Admin Credentials (untuk Development)

**Email:** admin@binarcahaya.org
**Password:** (akan di-set saat membuat user di Supabase Dashboard)

⚠️ **PENTING:** Jangan gunakan credentials default di production. Selalu ganti dengan email dan password yang aman.

## Fitur Admin Dashboard

Setelah login, Anda dapat:

- ✅ Melihat statistik donasi dan kampanye
- ✅ Melihat transaksi donasi terbaru
- ✅ Mengelola kampanye fundraising (coming soon)
- ✅ Mengelola kegiatan dan galeri foto (coming soon)
- ✅ Mengelola pendaftaran santri (coming soon)
- ✅ Upload laporan keuangan (coming soon)
- ✅ Melihat log aktivitas admin (coming soon)

## Database: Tabel yang diperlukan untuk fitur Admin

Untuk mendukung fitur admin yang tercantum, buat tabel-tabel berikut di database Supabase (Postgres):

- `campaigns` — menyimpan kampanye fundraising (title, slug, description, goal_amount, status, start/end dates, created_by)
- `activities` — menyimpan kegiatan/event (title, location, start_time, end_time, is_public)
- `gallery_photos` — foto galeri (file_url, caption, activity_id, campaign_id, uploaded_by)
- `santri_registrations` — pendaftaran santri (data pribadi, documents, status, processed_by)
- `financial_reports` — laporan keuangan (file_url, period_start, period_end, amount, status)
- `admin_activity_logs` — catatan aktivitas admin (admin_id, action, resource_type, resource_id, metadata, created_at)

Saya sudah menambahkan file migrasi SQL contoh di proyek:

- `supabase/migrations/20251214090000_create_admin_tables.sql`

Langkah singkat menjalankan migrasi di Supabase SQL Editor:

1. Buka Supabase → SQL Editor
2. Salin isi `supabase/migrations/20251214090000_create_admin_tables.sql` dan jalankan
3. Jika perlu, aktifkan ekstensi UUID: `CREATE EXTENSION IF NOT EXISTS "pgcrypto";`

Catatan: pastikan tabel `users` sudah ada dan memiliki kolom `id` (uuid) serta kolom `role` untuk menyimpan role admin.

## Troubleshooting

### Error: "Email atau password salah"
- Pastikan user sudah dibuat di Supabase Auth
- Pastikan user sudah dikonfirmasi (auto-confirm atau via email)
- Pastikan email dan password yang dimasukkan benar

### Error: "User tidak memiliki akses admin"
- Pastikan field `role` di tabel `users` sudah di-set ke `'admin'`
- Jalankan query UPDATE di SQL Editor untuk set role

### Error: "Cannot read property of null"
- Pastikan record di tabel `users` sudah ada dengan email yang sama dengan auth user
- Jika belum ada, tambahkan manual via SQL Editor

## Support

Jika mengalami masalah, hubungi tim development.
