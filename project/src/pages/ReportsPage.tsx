import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { FinancialReport } from '../types';
import { Download, FileText, TrendingUp, Calendar } from 'lucide-react';

interface DisbursementReport {
  id: string;
  campaign_id: string | null;
  title: string;
  description: string;
  amount: number;
  disbursed_date: string;
  recipient: string;
  proof_url: string | null;
  created_at: string;
  campaign?: {
    title: string;
  };
}

export default function ReportsPage() {
  const [financialReports, setFinancialReports] = useState<FinancialReport[]>([]);
  const [disbursementReports, setDisbursementReports] = useState<DisbursementReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'financial' | 'disbursement'>('financial');

  useEffect(() => {
    fetchReports();
  }, []);

  async function fetchReports() {
    try {
      const { data: financial, error: financialError } = await supabase
        .from('financial_reports')
        .select('*')
        .order('published_at', { ascending: false });

      if (financialError) throw financialError;
      setFinancialReports(financial || []);

      const { data: disbursement, error: disbursementError } = await supabase
        .from('disbursement_reports')
        .select(`
          *,
          campaign:campaigns(title)
        `)
        .order('disbursed_date', { ascending: false });

      if (disbursementError) throw disbursementError;
      setDisbursementReports(disbursement || []);
    } catch (error) {
      console.error('Error fetching reports:', error);
    } finally {
      setLoading(false);
    }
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
      month: 'long',
      year: 'numeric',
    }).format(date);
  }

  function handleDownload(url: string) {
    window.open(url, '_blank');
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#FAFBF9] to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse space-y-8">
            <div className="h-12 bg-gray-200 rounded w-1/3"></div>
            <div className="grid md:grid-cols-2 gap-6">
              {[1, 2].map((i) => (
                <div key={i} className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="h-8 bg-gray-200 rounded mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FAFBF9] to-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#1B2B1A] mb-4">
            Laporan Transparansi
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Komitmen kami untuk transparansi dan akuntabilitas dalam pengelolaan
            dana yayasan
          </p>
        </div>

        <div className="bg-gradient-to-br from-[#1E7A2F] to-[#2d9c47] rounded-2xl shadow-xl p-8 mb-12 text-white">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-8 h-8" />
                <h3 className="text-lg font-bold">Total Donasi</h3>
              </div>
              <p className="text-3xl font-bold">
                {formatCurrency(
                  financialReports.reduce((sum, r) => sum + r.total_income, 0)
                )}
              </p>
            </div>

            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <FileText className="w-8 h-8" />
                <h3 className="text-lg font-bold">Laporan Keuangan</h3>
              </div>
              <p className="text-3xl font-bold">{financialReports.length}</p>
            </div>

            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <Download className="w-8 h-8" />
                <h3 className="text-lg font-bold">Penyaluran Dana</h3>
              </div>
              <p className="text-3xl font-bold">{disbursementReports.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('financial')}
              className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                activeTab === 'financial'
                  ? 'bg-[#1E7A2F] text-white'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Laporan Keuangan
            </button>
            <button
              onClick={() => setActiveTab('disbursement')}
              className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                activeTab === 'disbursement'
                  ? 'bg-[#1E7A2F] text-white'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Laporan Penyaluran Dana
            </button>
          </div>

          <div className="p-8">
            {activeTab === 'financial' && (
              <div className="space-y-6">
                {financialReports.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    Belum ada laporan keuangan yang dipublikasikan
                  </div>
                ) : (
                  financialReports.map((report) => (
                    <div
                      key={report.id}
                      className="bg-gradient-to-br from-[#FAFBF9] to-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all"
                    >
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-[#1E7A2F] to-[#2d9c47] rounded-lg flex items-center justify-center">
                              <FileText className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h3 className="text-xl font-bold text-[#1B2B1A]">
                                {report.title}
                              </h3>
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Calendar className="w-4 h-4" />
                                <span>{report.report_period}</span>
                                <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-semibold">
                                  {report.report_type}
                                </span>
                              </div>
                            </div>
                          </div>

                          {report.summary && (
                            <p className="text-gray-700 mb-4">{report.summary}</p>
                          )}

                          <div className="grid grid-cols-2 gap-4 mb-4">
                            <div className="bg-white rounded-lg p-4 border border-gray-200">
                              <p className="text-sm text-gray-600 mb-1">
                                Total Pemasukan
                              </p>
                              <p className="text-lg font-bold text-[#1E7A2F]">
                                {formatCurrency(report.total_income)}
                              </p>
                            </div>
                            <div className="bg-white rounded-lg p-4 border border-gray-200">
                              <p className="text-sm text-gray-600 mb-1">
                                Total Pengeluaran
                              </p>
                              <p className="text-lg font-bold text-red-600">
                                {formatCurrency(report.total_expense)}
                              </p>
                            </div>
                          </div>

                          <p className="text-sm text-gray-500">
                            Dipublikasikan: {formatDate(report.published_at)}
                          </p>
                        </div>

                        <button
                          onClick={() =>
                            handleDownload(report.file_url)
                          }
                          className="bg-gradient-to-r from-[#FFC400] to-[#F6C300] text-[#1B2B1A] px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center gap-2 justify-center md:justify-start whitespace-nowrap"
                        >
                          <Download className="w-5 h-5" />
                          Download PDF
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'disbursement' && (
              <div className="space-y-6">
                {disbursementReports.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    Belum ada laporan penyaluran dana
                  </div>
                ) : (
                  disbursementReports.map((report) => (
                    <div
                      key={report.id}
                      className="bg-gradient-to-br from-[#FAFBF9] to-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all"
                    >
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-[#1B2B1A] mb-2">
                            {report.title}
                          </h3>

                          {report.campaign && (
                            <div className="inline-block bg-[#1E7A2F] bg-opacity-10 text-[#1E7A2F] px-3 py-1 rounded-full text-sm font-semibold mb-3">
                              Program: {report.campaign.title}
                            </div>
                          )}

                          <p className="text-gray-700 mb-4">{report.description}</p>

                          <div className="grid md:grid-cols-3 gap-4 mb-4">
                            <div className="bg-white rounded-lg p-4 border border-gray-200">
                              <p className="text-sm text-gray-600 mb-1">
                                Jumlah Dana
                              </p>
                              <p className="text-lg font-bold text-[#1E7A2F]">
                                {formatCurrency(report.amount)}
                              </p>
                            </div>
                            <div className="bg-white rounded-lg p-4 border border-gray-200">
                              <p className="text-sm text-gray-600 mb-1">Penerima</p>
                              <p className="text-lg font-bold text-[#1B2B1A]">
                                {report.recipient}
                              </p>
                            </div>
                            <div className="bg-white rounded-lg p-4 border border-gray-200">
                              <p className="text-sm text-gray-600 mb-1">
                                Tanggal Penyaluran
                              </p>
                              <p className="text-lg font-bold text-[#1B2B1A]">
                                {formatDate(report.disbursed_date)}
                              </p>
                            </div>
                          </div>
                        </div>

                        {report.proof_url && (
                          <button
                            onClick={() =>
                              handleDownload(report.proof_url!)
                            }
                            className="bg-gradient-to-r from-[#1E7A2F] to-[#2d9c47] text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center gap-2 justify-center md:justify-start whitespace-nowrap"
                          >
                            <Download className="w-5 h-5" />
                            Lihat Bukti
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-white border border-blue-200 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-[#1B2B1A] mb-4">
            Komitmen Transparansi
          </h2>
          <div className="grid md:grid-cols-2 gap-6 text-gray-700">
            <div>
              <h3 className="font-semibold text-[#1E7A2F] mb-2">
                Laporan Berkala
              </h3>
              <p className="text-sm">
                Kami menerbitkan laporan keuangan secara berkala setiap triwulan
                dan tahunan yang dapat diakses oleh publik
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-[#1E7A2F] mb-2">
                Audit Independen
              </h3>
              <p className="text-sm">
                Laporan keuangan kami diaudit oleh auditor independen untuk
                memastikan akuntabilitas
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-[#1E7A2F] mb-2">
                Penyaluran Tepat Sasaran
              </h3>
              <p className="text-sm">
                Setiap donasi disalurkan sesuai dengan program yang telah
                ditentukan dan dilaporkan secara detail
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-[#1E7A2F] mb-2">
                Akses Publik
              </h3>
              <p className="text-sm">
                Semua laporan dapat diunduh secara gratis oleh siapa saja untuk
                transparansi penuh
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
