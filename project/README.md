# Yayasan Rumah Qur'an "Binar Cahaya" - Website Resmi

Website modern untuk Yayasan Rumah Qur'an "Binar Cahaya" dengan sistem donasi, pendaftaran santri, dan dashboard admin yang komprehensif.

## 🌟 Fitur Utama

### Untuk Pengunjung (Public)

- **Homepage Modern** - Hero section dengan emblem soft-3D, progress donasi real-time, galeri foto, dan testimonial
- **Sistem Donasi** - Pilih nominal, metode pembayaran, dan download bukti donasi
- **Pendaftaran Santri** - Wizard 3 langkah (Data Siswa → Data Orang Tua → Upload Dokumen)
- **Galeri Kegiatan** - Masonry layout dengan lightbox untuk dokumentasi kegiatan yayasan
- **Laporan Transparansi** - Laporan keuangan dan penyaluran dana yang dapat diunduh publik
- **Feed Kegiatan** - List dan detail kegiatan dengan foto dan informasi lengkap

### Untuk Admin

- **Dashboard Statistik** - Overview donasi, kampanye, kegiatan, dan pendaftaran
- **Manajemen Kampanye** - CRUD kampanye fundraising
- **Manajemen Kegiatan** - Kelola kegiatan dan upload galeri foto
- **Manajemen Pendaftaran** - Review dan approve pendaftaran santri baru
- **Upload Laporan** - Upload laporan keuangan dan penyaluran dana
- **Transaksi Donasi** - View semua transaksi donasi yang masuk
- **Admin Activity Log** - Log semua aktivitas admin untuk audit

## 🎨 Design System

### Warna

- **Primary Green:** `#1E7A2F` - `#2d9c47` (gradient)
- **Accent Gold:** `#FFC400` - `#F6C300` (gradient)
- **Background:** `#FFFFFF` - `#FAFBF9`
- **Text:** `#1B2B1A`

### Typography

- **Headings:** Inter/System Font, Bold
- **Body:** Inter/System Font, Regular
- **Line Height:** 150% (body), 120% (headings)

### UI Components

- Soft-3D emblem dengan blur & glow effect
- Gradient buttons dengan hover animations
- Card shadows dengan rounded corners (2xl)
- Responsive masonry gallery
- Smooth transitions dan micro-interactions

## 🛠 Tech Stack

- **Frontend:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **State Management:** React Context API

## 📦 Database Schema

### Tables

1. **users** - User accounts (admin, staff, donor)
2. **students** - Data santri
3. **parents** - Data orang tua/wali santri
4. **admissions** - Pendaftaran santri baru
5. **documents** - File uploads (KK, akta, foto, dll)
6. **campaigns** - Kampanye fundraising
7. **donations** - Transaksi donasi
8. **activities** - Kegiatan yayasan
9. **gallery_photos** - Foto galeri kegiatan
10. **financial_reports** - Laporan keuangan
11. **disbursement_reports** - Laporan penyaluran dana
12. **admin_actions** - Log aktivitas admin

### Security (Row Level Security)

- ✅ RLS enabled untuk semua tabel
- ✅ Public read untuk data publik (campaigns, activities, reports)
- ✅ Authenticated access untuk user data
- ✅ Admin-only access untuk sensitive operations

## 🚀 Installation & Setup

### 1. Clone Repository

```bash
git clone <repository-url>
cd yayasan-binar-cahaya
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Environment Variables

File `.env` sudah tersedia dengan konfigurasi Supabase. Pastikan variabel berikut ada:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Database Setup

Database schema sudah otomatis dibuat dengan migration yang tersedia. Data seed (sample campaigns, activities, dll) juga sudah di-insert.

### 5. Setup Admin User

Untuk membuat admin user, ikuti instruksi di `SETUP_ADMIN.md`

### 6. Run Development Server

```bash
npm run dev
```

Website akan berjalan di `http://localhost:5173`

### 7. Build for Production

```bash
npm run build
```

## 📱 Halaman & Routes

### Public Routes

- `/` - Homepage
- `/tentang` - Tentang Yayasan (coming soon)
- `/program` - Program Yayasan (coming soon)
- `/penerimaan` - Pendaftaran Santri Baru
- `/donasi` - Halaman Donasi
- `/kegiatan` - List Kegiatan
- `/kegiatan/:slug` - Detail Kegiatan
- `/laporan` - Laporan Transparansi
- `/kontak` - Kontak (coming soon)

### Admin Routes (Protected)

- `/admin/login` - Login Admin
- `/admin/dashboard` - Dashboard Admin

## 🎯 Fitur Unggulan

### 1. Progress Donasi Real-Time

Menampilkan dana terkumpul untuk setiap kampanye tanpa menampilkan target (sesuai permintaan), dengan animated progress bar.

### 2. Wizard Pendaftaran 3 Langkah

Multi-step form dengan validation untuk pendaftaran santri:
- Step 1: Data Siswa (nama, tanggal lahir, alamat, dll)
- Step 2: Data Orang Tua (ayah, ibu, kontak)
- Step 3: Upload Dokumen (akta, KK, foto)

### 3. Sistem Donasi Lengkap

- Quick amount buttons
- Custom amount input
- Multiple payment methods
- Anonymous donation option
- Download receipt (text file)
- Auto-update campaign current_amount

### 4. Galeri Foto Interaktif

- Masonry grid layout
- Lightbox untuk view foto besar
- Caption untuk setiap foto
- Grouped by activity

### 5. Laporan Transparansi

- Laporan keuangan (quarterly/annual)
- Laporan penyaluran dana per program
- Download PDF untuk semua laporan
- Public access untuk transparansi penuh

## 🔐 Security Features

- Row Level Security (RLS) di semua tabel
- JWT-based authentication via Supabase Auth
- Role-based access control (admin/staff/donor)
- Input validation dan sanitization
- Secure file uploads
- Admin activity logging

## 📊 Admin Dashboard Features

### Overview

- Total donasi dan trend 30 hari
- Jumlah kampanye aktif
- Total kegiatan terdokumentasi
- Pendaftaran pending review
- Tabel transaksi terbaru
- Quick actions untuk operasi umum

### Management (Coming Soon)

- Kampanye: Create, edit, archive kampanye
- Kegiatan: Add activities, upload photos
- Pendaftaran: Review, approve, reject applications
- Laporan: Upload financial reports
- Users: Manage admin accounts

## 🎨 Design Philosophy

- **Warm & Friendly** - Warna hijau dan kuning/emas yang hangat
- **Spiritual** - Emblem dengan motif Islamic (sun, house, book)
- **Modern** - Clean design dengan soft shadows dan smooth animations
- **Accessible** - High contrast, readable fonts, keyboard navigation
- **Mobile-First** - Responsive di semua device sizes

## 🧪 Testing

```bash
# Type checking
npm run typecheck

# Linting
npm run lint

# Build test
npm run build
```

## 📝 Sample Data

Website sudah include sample data:

- 4 kampanye aktif dengan foto dari Pexels
- 5 kegiatan (upcoming, ongoing, completed)
- Galeri foto untuk setiap kegiatan
- 1 laporan keuangan Q4 2023
- Sample donasi dan transaksi

## 🤝 Contributing

Untuk berkontribusi pada project ini:

1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

Copyright © 2024 Yayasan Rumah Qur'an Binar Cahaya. All rights reserved.

## 📞 Support

Untuk support atau pertanyaan:
- Email: info@binarcahaya.org
- Phone: +62 821 2345 6789

---

**Built with ❤️ for the sake of Allah SWT**
