import { Mail, Phone, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';
import { useRouter } from '../context/RouterContext';

export default function Footer() {
  const { navigate } = useRouter();

  return (
    <footer className="bg-gradient-to-br from-[#1B2B1A] to-[#1E7A2F] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#FFC400] to-[#F6C300] rounded-lg flex items-center justify-center shadow-lg">
                <img src="/rqbc.jpeg"></img>
              </div>
              <div>
                <h3 className="text-lg font-bold">Rumah Qur'an</h3>
                <p className="text-sm text-[#FFC400] font-medium">Binar Cahaya</p>
              </div>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              Yayasan pendidikan Islam yang fokus pada tahfidz Al-Qur'an dan pembentukan akhlak mulia
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-10 h-10 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-lg flex items-center justify-center transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-lg flex items-center justify-center transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-lg flex items-center justify-center transition-all">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Menu</h4>
            <ul className="space-y-2">
              {['Beranda', 'Tentang', 'Program', 'Penerimaan', 'Kegiatan'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => navigate(`/${item.toLowerCase()}`)}
                    className="text-sm text-gray-300 hover:text-[#FFC400] transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Layanan</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => navigate('/donasi')} className="text-sm text-gray-300 hover:text-[#FFC400] transition-colors">
                  Donasi
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/laporan')} className="text-sm text-gray-300 hover:text-[#FFC400] transition-colors">
                  Laporan Keuangan
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/kontak')} className="text-sm text-gray-300 hover:text-[#FFC400] transition-colors">
                  Kontak
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/admin/login')} className="text-sm text-gray-300 hover:text-[#FFC400] transition-colors">
                  Login Admin
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Kontak</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#FFC400] flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-300">
                  Jl. Raya Pendidikan No. 123, Jakarta Selatan 12345
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#FFC400] flex-shrink-0" />
                <span className="text-sm text-gray-300">
                  +62 821 2345 6789
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#FFC400] flex-shrink-0" />
                <span className="text-sm text-gray-300">
                  info@binarcahaya.org
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white border-opacity-20 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-300">
            © {new Date().getFullYear()} Yayasan Rumah Qur'an Binar Cahaya. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
