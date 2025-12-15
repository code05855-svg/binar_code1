import Hero from '../components/Hero';
import CampaignProgress from '../components/home/CampaignProgress';
import GallerySection from '../components/home/GallerySection';
import ActivityCards from '../components/home/ActivityCards';
import TestimonialSection from '../components/home/TestimonialSection';
import { Heart, BookOpen, Users, Award } from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      icon: BookOpen,
      title: 'Tahfidz Al-Qur\'an',
      description: 'Program hafalan Al-Qur\'an dengan metode terbukti efektif dan menyenangkan',
    },
    {
      icon: Users,
      title: 'Pembinaan Akhlak',
      description: 'Membentuk karakter Islami yang kuat dan berakhlak mulia',
    },
    {
      icon: Heart,
      title: 'Beasiswa Penuh',
      description: 'Kesempatan beasiswa bagi santri berprestasi dari keluarga kurang mampu',
    },
    {
      icon: Award,
      title: 'Pengajar Berkualitas',
      description: 'Ustadz dan ustadzah berpengalaman dengan sanad yang jelas',
    },
  ];

  return (
    <div className="min-h-screen">
      <Hero />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-[#FAFBF9] to-white p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-[#1E7A2F] to-[#2d9c47] rounded-xl flex items-center justify-center mb-4 shadow-lg">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-[#1B2B1A] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-[#FAFBF9] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1B2B1A] mb-4">
              Kampanye Donasi Aktif
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Bantu kami mewujudkan program-program pendidikan Al-Qur'an untuk generasi terbaik
            </p>
          </div>
          <CampaignProgress />
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1B2B1A] mb-4">
              Kegiatan Terbaru
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Lihat berbagai kegiatan dan program yang kami laksanakan
            </p>
          </div>
          <ActivityCards />
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-[#FAFBF9] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1B2B1A] mb-4">
              Galeri Foto Kegiatan
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Dokumentasi momen berharga dalam setiap kegiatan yayasan
            </p>
          </div>
          <GallerySection />
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1B2B1A] mb-4">
              Testimoni
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Apa kata mereka tentang Yayasan Rumah Qur'an Binar Cahaya
            </p>
          </div>
          <TestimonialSection />
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[#1E7A2F] to-[#2d9c47] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-[#FFC400] rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-[#F6C300] rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Mari Bersama Membangun Generasi Qur'ani
          </h2>
          <p className="text-lg text-white text-opacity-90 mb-8 leading-relaxed">
            Setiap donasi Anda adalah investasi untuk masa depan generasi yang mencintai dan mengamalkan Al-Qur'an
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => window.location.href = '/donasi'}
              className="bg-gradient-to-r from-[#FFC400] to-[#F6C300] text-[#1B2B1A] px-8 py-4 rounded-lg font-bold text-base hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              Donasi Sekarang
            </button>
            <button
              onClick={() => window.location.href = '/penerimaan'}
              className="bg-white text-[#1E7A2F] px-8 py-4 rounded-lg font-bold text-base hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              Daftar Santri Baru
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
