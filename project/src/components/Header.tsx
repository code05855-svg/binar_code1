import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from '../context/RouterContext';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { navigate, currentPath } = useRouter();

  const menuItems = [
    { label: 'Beranda', path: '/' },
    { label: 'Tentang', path: '/tentang' },
    { label: 'Program', path: '/program' },
    { label: 'Penerimaan', path: '/penerimaan' },
    { label: 'Kegiatan', path: '/kegiatan' },
    { label: 'Laporan', path: '/laporan' },
    { label: 'Kontak', path: '/kontak' },
  ];

  const handleNavigate = (path: string) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center cursor-pointer" onClick={() => handleNavigate('/')}>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#1E7A2F] to-[#2d9c47] rounded-lg flex items-center justify-center shadow-md">
                <img src="/rqbc.jpeg"></img>
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#1B2B1A]">Rumah Qur'an</h1>
                <p className="text-xs text-[#1E7A2F] font-medium">Binar Cahaya</p>
              </div>
            </div>
          </div>

          <nav className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleNavigate(item.path)}
                className={`text-sm font-medium transition-colors hover:text-[#1E7A2F] ${
                  currentPath === item.path ? 'text-[#1E7A2F]' : 'text-[#1B2B1A]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNavigate('/donasi')}
              className="bg-gradient-to-r from-[#FFC400] to-[#F6C300] text-[#1B2B1A] px-6 py-2.5 rounded-lg font-semibold text-sm hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              Donasi Sekarang
            </button>
          </nav>

          <button
            className="lg:hidden text-[#1B2B1A] p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100">
          <nav className="px-4 py-4 space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleNavigate(item.path)}
                className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${
                  currentPath === item.path
                    ? 'bg-[#1E7A2F] bg-opacity-10 text-[#1E7A2F]'
                    : 'text-[#1B2B1A] hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNavigate('/donasi')}
              className="block w-full bg-gradient-to-r from-[#FFC400] to-[#F6C300] text-[#1B2B1A] px-4 py-3 rounded-lg font-semibold text-center mt-4"
            >
              Donasi Sekarang
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
