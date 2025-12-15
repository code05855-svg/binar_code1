import { RouterProvider, useRouter } from './context/RouterContext';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AdmissionPage from './pages/AdmissionPage';
import DonationPage from './pages/DonationPage';
import ActivitiesPage from './pages/ActivitiesPage';
import ReportsPage from './pages/ReportsPage';
import LoginPage from './pages/admin/LoginPage';
import DashboardPage from './pages/admin/DashboardPage';
import CampaignsPage from './pages/admin/CampaignsPage';
import ActivitiesPageAdmin from './pages/admin/ActivitiesPage';
import GalleryPage from './pages/admin/GalleryPage';
import RegistrationsPage from './pages/admin/RegistrationsPage';
import FinancialReportsPage from './pages/admin/FinancialReportsPage';
import LogsPage from './pages/admin/LogsPage';

function AppContent() {
  const { currentPath } = useRouter();

  const isAdminRoute = currentPath.startsWith('/admin');

  const renderPage = () => {
    if (currentPath === '/') return <HomePage />;
    if (currentPath === '/penerimaan') return <AdmissionPage />;
    if (currentPath === '/donasi') return <DonationPage />;
    if (currentPath.startsWith('/kegiatan')) return <ActivitiesPage />;
    if (currentPath === '/laporan') return <ReportsPage />;
    if (currentPath === '/admin/login') return <LoginPage />;
    if (currentPath === '/admin/dashboard') return <DashboardPage />;
    if (currentPath === '/admin/campaigns') return <CampaignsPage />;
    if (currentPath === '/admin/activities') return <ActivitiesPageAdmin />;
    if (currentPath === '/admin/gallery') return <GalleryPage />;
    if (currentPath === '/admin/registrations') return <RegistrationsPage />;
    if (currentPath === '/admin/financial-reports') return <FinancialReportsPage />;
    if (currentPath === '/admin/logs') return <LogsPage />;

    return (
      <div className="min-h-screen bg-gradient-to-br from-[#FAFBF9] to-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#1B2B1A] mb-4">
            Halaman Dalam Pengembangan
          </h1>
          <p className="text-gray-600">
            Halaman ini akan segera hadir
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      {!isAdminRoute && <Header />}
      <main className="flex-1">{renderPage()}</main>
      {!isAdminRoute && <Footer />}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <RouterProvider>
        <AppContent />
      </RouterProvider>
    </AuthProvider>
  );
}

export default App;
