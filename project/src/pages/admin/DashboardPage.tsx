import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from '../../context/RouterContext';
import { supabase } from '../../lib/supabase';
import {
  Users,
  DollarSign,
  Calendar,
  FileText,
  TrendingUp,
  LogOut,
  Plus,
} from 'lucide-react';

interface Stats {
  totalDonations: number;
  totalCampaigns: number;
  totalActivities: number;
  totalAdmissions: number;
  recentDonations: number;
}

interface RecentTransaction {
  id: string;
  donor_name: string;
  amount: number;
  payment_status: string;
  donated_at: string;
  campaign?: { title: string };
}

export default function DashboardPage() {
  const { user, signOut, loading: authLoading } = useAuth();
  const { navigate, currentPath } = useRouter();
  const [stats, setStats] = useState<Stats>({
    totalDonations: 0,
    totalCampaigns: 0,
    totalActivities: 0,
    totalAdmissions: 0,
    recentDonations: 0,
  });
  const [recentTransactions, setRecentTransactions] = useState<RecentTransaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeSectionState] = useState<string>('overview');
  const activeSection =
    currentPath === '/admin/dashboard'
      ? 'overview'
      : currentPath === '/admin/campaigns'
      ? 'campaigns'
      : currentPath === '/admin/activities'
      ? 'activities'
      : currentPath === '/admin/registrations'
      ? 'admissions'
      : currentPath === '/admin/financial-reports'
      ? 'reports'
      : activeSectionState;

  useEffect(() => {
    if (!authLoading) {
      if (!user || user.role !== 'admin') {
        navigate('/admin/login');
      } else {
        fetchDashboardData();
      }
    }
  }, [user, authLoading, navigate]);

  async function fetchDashboardData() {
    try {
      const [donationsRes, campaignsRes, activitiesRes, admissionsRes, recentRes] =
        await Promise.all([
          supabase.from('donations').select('amount', { count: 'exact' }),
          supabase.from('campaigns').select('*', { count: 'exact' }).eq('status', 'active'),
          supabase.from('activities').select('*', { count: 'exact' }),
          supabase.from('admissions').select('*', { count: 'exact' }).eq('status', 'pending'),
          supabase
            .from('donations')
            .select('*, campaign:campaigns(title)')
            .order('donated_at', { ascending: false })
            .limit(10),
        ]);

      const totalDonationsAmount = donationsRes.data?.reduce(
        (sum, d) => sum + Number(d.amount),
        0
      ) || 0;

      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      const recentDonationsRes = await supabase
        .from('donations')
        .select('amount')
        .gte('donated_at', thirtyDaysAgo.toISOString());

      const recentDonationsAmount = recentDonationsRes.data?.reduce(
        (sum, d) => sum + Number(d.amount),
        0
      ) || 0;

      setStats({
        totalDonations: totalDonationsAmount,
        totalCampaigns: campaignsRes.count || 0,
        totalActivities: activitiesRes.count || 0,
        totalAdmissions: admissionsRes.count || 0,
        recentDonations: recentDonationsAmount,
      });

      setRecentTransactions(recentRes.data || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSignOut() {
    await signOut();
    navigate('/admin/login');
  }

  function formatCurrency(amount: number) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  }

  function formatDate(dateString: string) {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#1E7A2F] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-gradient-to-r from-[#1E7A2F] to-[#2d9c47] text-white px-6 py-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-sm text-white text-opacity-90">
              Yayasan Rumah Qur'an Binar Cahaya
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-semibold">{user.full_name}</p>
              <p className="text-sm text-white text-opacity-80">{user.email}</p>
            </div>
            <button
              onClick={handleSignOut}
              className="bg-white bg-opacity-20 hover:bg-opacity-30 p-2 rounded-lg transition-all"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-wrap gap-2 mb-8">
          {[
            { id: 'overview', label: 'Overview', path: '/admin/dashboard' },
            { id: 'campaigns', label: 'Kampanye', path: '/admin/campaigns' },
            { id: 'activities', label: 'Kegiatan', path: '/admin/activities' },
            { id: 'admissions', label: 'Pendaftaran', path: '/admin/registrations' },
            { id: 'reports', label: 'Laporan', path: '/admin/financial-reports' },
          ].map((section) => (
            <button
              key={section.id}
              onClick={() => navigate(section.path)}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                window.location.pathname === section.path
                  ? 'bg-[#1E7A2F] text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              {section.label}
            </button>
          ))}
        </div>

        {activeSection === 'overview' && (
          <div className="space-y-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-[#1E7A2F]">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#1E7A2F] to-[#2d9c47] rounded-xl flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-white" />
                  </div>
                  <TrendingUp className="w-5 h-5 text-green-500" />
                </div>
                <p className="text-gray-600 text-sm mb-1">Total Donasi</p>
                <p className="text-2xl font-bold text-[#1B2B1A]">
                  {formatCurrency(stats.totalDonations)}
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  30 hari terakhir: {formatCurrency(stats.recentDonations)}
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-[#FFC400]">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#FFC400] to-[#F6C300] rounded-xl flex items-center justify-center">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-1">Kampanye Aktif</p>
                <p className="text-2xl font-bold text-[#1B2B1A]">{stats.totalCampaigns}</p>
                <p className="text-xs text-gray-500 mt-2">Program sedang berjalan</p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-500">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-1">Total Kegiatan</p>
                <p className="text-2xl font-bold text-[#1B2B1A]">{stats.totalActivities}</p>
                <p className="text-xs text-gray-500 mt-2">Kegiatan terdokumentasi</p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-purple-500">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-1">Pendaftaran Pending</p>
                <p className="text-2xl font-bold text-[#1B2B1A]">{stats.totalAdmissions}</p>
                <p className="text-xs text-gray-500 mt-2">Menunggu review</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-[#1B2B1A]">
                  Transaksi Donasi Terbaru
                </h2>
                <button
                  onClick={() => navigate('/admin/donations')}
                  className="text-[#1E7A2F] hover:underline text-sm font-semibold"
                >
                  Lihat Semua →
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                        Donatur
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                        Program
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                        Jumlah
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                        Status
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                        Tanggal
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {recentTransactions.map((transaction) => (
                      <tr key={transaction.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">
                          {transaction.donor_name}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-700">
                          {transaction.campaign?.title || '-'}
                        </td>
                        <td className="px-4 py-3 text-sm font-semibold text-[#1E7A2F]">
                          {formatCurrency(transaction.amount)}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2 py-1 text-xs font-semibold rounded-full ${
                              transaction.payment_status === 'completed'
                                ? 'bg-green-100 text-green-700'
                                : transaction.payment_status === 'pending'
                                ? 'bg-yellow-100 text-yellow-700'
                                : 'bg-red-100 text-red-700'
                            }`}
                          >
                            {transaction.payment_status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {formatDate(transaction.donated_at)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-[#1B2B1A] mb-4">
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  <button
                    onClick={() => navigate('/admin/campaigns')}
                    className="w-full flex items-center gap-3 p-4 bg-gradient-to-r from-[#1E7A2F] to-[#2d9c47] text-white rounded-lg hover:shadow-lg transition-all"
                  >
                    <Plus className="w-5 h-5" />
                    <span className="font-semibold">Buat Kampanye Baru</span>
                  </button>
                  <button
                    onClick={() => navigate('/admin/activities')}
                    className="w-full flex items-center gap-3 p-4 bg-gradient-to-r from-[#FFC400] to-[#F6C300] text-[#1B2B1A] rounded-lg hover:shadow-lg transition-all"
                  >
                    <Plus className="w-5 h-5" />
                    <span className="font-semibold">Tambah Kegiatan</span>
                  </button>
                  <button
                    onClick={() => navigate('/admin/financial-reports')}
                    className="w-full flex items-center gap-3 p-4 bg-blue-500 text-white rounded-lg hover:shadow-lg transition-all"
                  >
                    <FileText className="w-5 h-5" />
                    <span className="font-semibold">Upload Laporan Keuangan</span>
                  </button>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#1E7A2F] to-[#2d9c47] rounded-2xl shadow-lg p-6 text-white">
                <h3 className="text-lg font-bold mb-4">System Status</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-white text-opacity-90">Database</span>
                    <span className="px-3 py-1 bg-green-500 rounded-full text-xs font-semibold">
                      Online
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white text-opacity-90">Storage</span>
                    <span className="px-3 py-1 bg-green-500 rounded-full text-xs font-semibold">
                      Online
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white text-opacity-90">Last Backup</span>
                    <span className="text-sm">2 hours ago</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection !== 'overview' && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg mb-4">
                Fitur {activeSection} sedang dalam pengembangan
              </p>
              <p className="text-sm text-gray-500">
                Halaman ini akan menampilkan manajemen lengkap untuk{' '}
                {activeSection}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
