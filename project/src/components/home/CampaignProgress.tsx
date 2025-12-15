import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { Campaign } from '../../types';
import { useRouter } from '../../context/RouterContext';
import { TrendingUp } from 'lucide-react';

export default function CampaignProgress() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const { navigate } = useRouter();

  useEffect(() => {
    fetchCampaigns();
  }, []);

  async function fetchCampaigns() {
    try {
      const { data, error } = await supabase
        .from('campaigns')
        .select('*')
        .eq('status', 'active')
        .order('created_at', { ascending: false })
        .limit(3);

      if (error) throw error;
      setCampaigns(data || []);
    } catch (error) {
      console.error('Error fetching campaigns:', error);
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

  if (loading) {
    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-2xl shadow-lg p-6 animate-pulse">
            <div className="h-48 bg-gray-200 rounded-xl mb-4"></div>
            <div className="h-6 bg-gray-200 rounded mb-3"></div>
            <div className="h-4 bg-gray-200 rounded mb-4"></div>
            <div className="h-12 bg-gray-200 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {campaigns.map((campaign) => {
        const progress = (campaign.current_amount / campaign.target_amount) * 100;

        return (
          <div
            key={campaign.id}
            className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer"
            onClick={() => navigate(`/donasi?campaign=${campaign.slug}`)}
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={campaign.image_url || 'https://images.pexels.com/photos/2041540/pexels-photo-2041540.jpeg?auto=compress&cs=tinysrgb&w=800'}
                alt={campaign.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute top-4 right-4 bg-[#FFC400] text-[#1B2B1A] px-3 py-1 rounded-full text-sm font-bold">
                {Math.round(progress)}%
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold text-[#1B2B1A] mb-2 line-clamp-2 group-hover:text-[#1E7A2F] transition-colors">
                {campaign.title}
              </h3>

              <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                {campaign.description}
              </p>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Terkumpul</span>
                  <span className="text-lg font-bold text-[#1E7A2F]">
                    {formatCurrency(campaign.current_amount)}
                  </span>
                </div>

                <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#1E7A2F] to-[#2d9c47] rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${Math.min(progress, 100)}%` }}
                  ></div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/donasi?campaign=${campaign.slug}`);
                  }}
                  className="w-full bg-gradient-to-r from-[#FFC400] to-[#F6C300] text-[#1B2B1A] py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  Donasi Sekarang
                  <TrendingUp className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
