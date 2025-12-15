import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Campaign } from '../types';
import { Download, Heart, Check } from 'lucide-react';

const quickAmounts = [50000, 100000, 250000, 500000, 1000000, 2000000];

const paymentMethods = [
  { id: 'bank_transfer', name: 'Transfer Bank', icon: '🏦' },
  { id: 'e_wallet', name: 'E-Wallet (GoPay/OVO/Dana)', icon: '📱' },
  { id: 'credit_card', name: 'Kartu Kredit', icon: '💳' },
];

export default function DonationPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [selectedCampaign, setSelectedCampaign] = useState<string>('');
  const [amount, setAmount] = useState<number>(0);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<string>('');
  const [donorName, setDonorName] = useState<string>('');
  const [donorEmail, setDonorEmail] = useState<string>('');
  const [donorPhone, setDonorPhone] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [isAnonymous, setIsAnonymous] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const [donationId, setDonationId] = useState<string>('');

  useEffect(() => {
    fetchCampaigns();
    const urlParams = new URLSearchParams(window.location.search);
    const campaignSlug = urlParams.get('campaign');
    if (campaignSlug) {
      setSelectedCampaign(campaignSlug);
    }
  }, []);

  async function fetchCampaigns() {
    try {
      const { data, error } = await supabase
        .from('campaigns')
        .select('*')
        .eq('status', 'active')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setCampaigns(data || []);
      if (data && data.length > 0 && !selectedCampaign) {
        setSelectedCampaign(data[0].slug);
      }
    } catch (error) {
      console.error('Error fetching campaigns:', error);
    }
  }

  function formatCurrency(value: number) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);
  }

  function handleCustomAmountChange(value: string) {
    const numericValue = value.replace(/\D/g, '');
    setCustomAmount(numericValue);
    setAmount(parseInt(numericValue) || 0);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!selectedCampaign || amount < 10000 || !paymentMethod || !donorName) {
      alert('Mohon lengkapi semua field yang diperlukan');
      return;
    }

    setSubmitting(true);

    try {
      const campaign = campaigns.find((c) => c.slug === selectedCampaign);

      const { data: donation, error } = await supabase
        .from('donations')
        .insert([
          {
            campaign_id: campaign?.id,
            donor_name: isAnonymous ? 'Hamba Allah' : donorName,
            donor_email: isAnonymous ? null : donorEmail,
            donor_phone: isAnonymous ? null : donorPhone,
            amount,
            payment_method: paymentMethod,
            payment_status: 'completed',
            transaction_id: `TRX${Date.now()}`,
            is_anonymous: isAnonymous,
            message,
          },
        ])
        .select()
        .single();

      if (error) throw error;

      if (campaign) {
        await supabase
          .from('campaigns')
          .update({ current_amount: campaign.current_amount + amount })
          .eq('id', campaign.id);
      }

      setDonationId(donation.id);
      setSuccess(true);
    } catch (error) {
      console.error('Error submitting donation:', error);
      alert('Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setSubmitting(false);
    }
  }

  function generateReceipt() {
    const receiptData = `
===========================================
    BUKTI DONASI
    Yayasan Rumah Qur'an Binar Cahaya
===========================================

ID Transaksi: ${donationId}
Tanggal: ${new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })}

Nama Donatur: ${isAnonymous ? 'Hamba Allah (Anonim)' : donorName}
${!isAnonymous && donorEmail ? `Email: ${donorEmail}` : ''}
${!isAnonymous && donorPhone ? `Telepon: ${donorPhone}` : ''}

Program: ${campaigns.find((c) => c.slug === selectedCampaign)?.title}
Jumlah Donasi: ${formatCurrency(amount)}
Metode Pembayaran: ${paymentMethods.find((m) => m.id === paymentMethod)?.name}

${message ? `Pesan:\n${message}` : ''}

===========================================
Terima kasih atas dukungan Anda!
Semoga menjadi amal jariyah yang berkelanjutan.
===========================================
    `;

    const blob = new Blob([receiptData], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Bukti-Donasi-${donationId}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#FAFBF9] to-white py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-12 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-[#1E7A2F] to-[#2d9c47] rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-12 h-12 text-white" />
            </div>

            <h2 className="text-3xl font-bold text-[#1B2B1A] mb-4">
              Donasi Berhasil!
            </h2>

            <div className="bg-gradient-to-br from-[#FFC400] to-[#F6C300] p-6 rounded-xl mb-6">
              <p className="text-[#1B2B1A] text-lg font-semibold mb-2">
                Jumlah Donasi
              </p>
              <p className="text-4xl font-bold text-[#1B2B1A]">
                {formatCurrency(amount)}
              </p>
            </div>

            <p className="text-gray-600 mb-8 leading-relaxed">
              Jazakumullahu khairan katsiran atas donasi Anda. Semoga menjadi
              amal jariyah yang berkelanjutan dan bermanfaat untuk generasi
              Qur'ani.
            </p>

            <div className="space-y-3">
              <button
                onClick={generateReceipt}
                className="w-full bg-gradient-to-r from-[#1E7A2F] to-[#2d9c47] text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download Bukti Donasi
              </button>

              <button
                onClick={() => (window.location.href = '/')}
                className="w-full bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-all"
              >
                Kembali ke Beranda
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FAFBF9] to-white py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#1B2B1A] mb-4">
            Donasi untuk Masa Depan Generasi Qur'ani
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Setiap rupiah yang Anda berikan adalah investasi untuk masa depan
            generasi yang mencintai dan mengamalkan Al-Qur'an
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Pilih Program Donasi
                  </label>
                  <div className="grid md:grid-cols-2 gap-3">
                    {campaigns.map((campaign) => (
                      <button
                        key={campaign.id}
                        type="button"
                        onClick={() => setSelectedCampaign(campaign.slug)}
                        className={`p-4 rounded-xl border-2 text-left transition-all ${
                          selectedCampaign === campaign.slug
                            ? 'border-[#1E7A2F] bg-[#1E7A2F] bg-opacity-5'
                            : 'border-gray-200 hover:border-[#1E7A2F]'
                        }`}
                      >
                        <p className="font-semibold text-[#1B2B1A] mb-1">
                          {campaign.title}
                        </p>
                        <p className="text-xs text-gray-600 line-clamp-2">
                          {campaign.description}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Pilih Nominal Donasi
                  </label>
                  <div className="grid grid-cols-3 gap-3 mb-3">
                    {quickAmounts.map((quickAmount) => (
                      <button
                        key={quickAmount}
                        type="button"
                        onClick={() => {
                          setAmount(quickAmount);
                          setCustomAmount('');
                        }}
                        className={`py-3 px-4 rounded-lg border-2 font-semibold transition-all ${
                          amount === quickAmount && !customAmount
                            ? 'border-[#1E7A2F] bg-[#1E7A2F] text-white'
                            : 'border-gray-200 text-gray-700 hover:border-[#1E7A2F]'
                        }`}
                      >
                        {formatCurrency(quickAmount)}
                      </button>
                    ))}
                  </div>

                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold">
                      Rp
                    </span>
                    <input
                      type="text"
                      value={customAmount}
                      onChange={(e) => handleCustomAmountChange(e.target.value)}
                      placeholder="Masukkan nominal lainnya"
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#1E7A2F]"
                    />
                  </div>
                  {amount > 0 && (
                    <p className="text-sm text-gray-600 mt-2">
                      Total donasi: <strong>{formatCurrency(amount)}</strong>
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Metode Pembayaran
                  </label>
                  <div className="space-y-2">
                    {paymentMethods.map((method) => (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        className={`w-full p-4 rounded-lg border-2 flex items-center gap-3 transition-all ${
                          paymentMethod === method.id
                            ? 'border-[#1E7A2F] bg-[#1E7A2F] bg-opacity-5'
                            : 'border-gray-200 hover:border-[#1E7A2F]'
                        }`}
                      >
                        <span className="text-2xl">{method.icon}</span>
                        <span className="font-semibold text-[#1B2B1A]">
                          {method.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <input
                      type="checkbox"
                      id="anonymous"
                      checked={isAnonymous}
                      onChange={(e) => setIsAnonymous(e.target.checked)}
                      className="w-5 h-5 text-[#1E7A2F] border-gray-300 rounded focus:ring-[#1E7A2F]"
                    />
                    <label htmlFor="anonymous" className="text-sm font-medium text-gray-700">
                      Donasi sebagai Hamba Allah (Anonim)
                    </label>
                  </div>

                  {!isAnonymous && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nama Lengkap <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={donorName}
                          onChange={(e) => setDonorName(e.target.value)}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E7A2F]"
                          placeholder="Masukkan nama lengkap"
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email
                          </label>
                          <input
                            type="email"
                            value={donorEmail}
                            onChange={(e) => setDonorEmail(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E7A2F]"
                            placeholder="email@contoh.com"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            No. Telepon
                          </label>
                          <input
                            type="tel"
                            value={donorPhone}
                            onChange={(e) => setDonorPhone(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E7A2F]"
                            placeholder="081234567890"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pesan atau Doa (Opsional)
                    </label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E7A2F]"
                      placeholder="Tulis pesan atau doa Anda..."
                    ></textarea>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting || amount < 10000}
                  className="w-full bg-gradient-to-r from-[#FFC400] to-[#F6C300] text-[#1B2B1A] py-4 rounded-lg font-bold text-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Heart className="w-5 h-5" />
                  {submitting ? 'Memproses...' : 'Donasi Sekarang'}
                </button>
              </div>
            </form>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl font-bold text-[#1B2B1A] mb-4">
                Kenapa Berdonasi?
              </h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-[#1E7A2F] mt-1">✓</span>
                  <span>Membantu santri belajar Al-Qur'an dengan fasilitas terbaik</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#1E7A2F] mt-1">✓</span>
                  <span>Menjadi amal jariyah yang terus mengalir pahalanya</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#1E7A2F] mt-1">✓</span>
                  <span>Mendukung pendidikan Islam berkualitas</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#1E7A2F] mt-1">✓</span>
                  <span>Laporan penggunaan dana yang transparan</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-[#1E7A2F] to-[#2d9c47] rounded-2xl shadow-xl p-6 text-white">
              <h3 className="text-xl font-bold mb-3">Donasi Aman</h3>
              <p className="text-sm text-white text-opacity-90 leading-relaxed">
                Semua transaksi donasi dijamin aman dan tercatat. Anda akan
                mendapatkan bukti donasi yang dapat diunduh setelah transaksi
                berhasil.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
