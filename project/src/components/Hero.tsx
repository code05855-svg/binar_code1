import { useRouter } from '../context/RouterContext';

export default function Hero() {
  const { navigate } = useRouter();

  return (
    <section className="relative bg-gradient-to-br from-[#FAFBF9] via-white to-[#FAFBF9] overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMwLTkuOTQtOC4wNi0xOC0xOC0xOCIgc3Ryb2tlPSIjMUU3QTJGIiBzdHJva2Utd2lkdGg9IjAuNSIgb3BhY2l0eT0iMC4xIi8+PC9nPjwvc3ZnPg==')] opacity-30"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-block">
              <span className="bg-gradient-to-r from-[#1E7A2F] to-[#2d9c47] text-white px-4 py-2 rounded-full text-sm font-semibold shadow-md">
                Yayasan Pendidikan Islam
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1B2B1A] leading-tight">
              Mendidik dengan{' '}
              <span className="text-[#1E7A2F] relative">
                Cahaya Qur'an
                <svg className="absolute -bottom-2 left-0 w-full" height="12" viewBox="0 0 200 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 10C60 2 140 2 198 10" stroke="#FFC400" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </span>
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
              Membentuk generasi Qur'ani yang berakhlak mulia, hafal Al-Qur'an, dan bermanfaat untuk umat
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate('/penerimaan')}
                className="group bg-gradient-to-r from-[#1E7A2F] to-[#2d9c47] text-white px-8 py-4 rounded-lg font-semibold text-base hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
              >
                Daftar Sekarang — Tempat Terbatas
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>

              <button
                onClick={() => navigate('/donasi')}
                className="bg-gradient-to-r from-[#FFC400] to-[#F6C300] text-[#1B2B1A] px-8 py-4 rounded-lg font-semibold text-base hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Bantu Sekarang
              </button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <p className="text-3xl font-bold text-[#1E7A2F]">200+</p>
                <p className="text-sm text-gray-600">Santri Aktif</p>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div>
                <p className="text-3xl font-bold text-[#1E7A2F]">50+</p>
                <p className="text-sm text-gray-600">Hafidz Lulus</p>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div>
                <p className="text-3xl font-bold text-[#1E7A2F]">10+</p>
                <p className="text-sm text-gray-600">Tahun Berdiri</p>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              <div className="absolute inset-0 bg-gradient-to-br from-[#1E7A2F] to-[#2d9c47] rounded-3xl blur-3xl opacity-20 animate-pulse"></div>

              <div className="relative bg-gradient-to-br from-[#1E7A2F] to-[#2d9c47] p-12 rounded-3xl shadow-2xl">
                <div className="absolute top-6 right-6 w-20 h-20 bg-[#FFC400] rounded-full blur-2xl opacity-60"></div>
                <div className="absolute bottom-6 left-6 w-16 h-16 bg-[#F6C300] rounded-full blur-2xl opacity-60"></div>

                <div className="relative bg-white bg-opacity-10 backdrop-blur-sm p-8 rounded-2xl flex items-center justify-center">
                  <img src="/rqbc.jpeg"></img>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
