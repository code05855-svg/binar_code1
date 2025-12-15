import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { Activity } from '../../types';
import { useRouter } from '../../context/RouterContext';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';

export default function ActivityCards() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const { navigate } = useRouter();

  useEffect(() => {
    fetchActivities();
  }, []);

  async function fetchActivities() {
    try {
      const { data, error } = await supabase
        .from('activities')
        .select('*')
        .in('status', ['completed', 'ongoing'])
        .order('activity_date', { ascending: false })
        .limit(6);

      if (error) throw error;
      setActivities(data || []);
    } catch (error) {
      console.error('Error fetching activities:', error);
    } finally {
      setLoading(false);
    }
  }

  function formatDate(dateString: string) {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  }

  if (loading) {
    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">
            <div className="h-48 bg-gray-200"></div>
            <div className="p-6 space-y-3">
              <div className="h-6 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {activities.map((activity) => (
        <div
          key={activity.id}
          className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer"
          onClick={() => navigate(`/kegiatan/${activity.slug}`)}
        >
          <div className="relative h-48 overflow-hidden">
            <img
              src={activity.thumbnail_url || 'https://images.pexels.com/photos/8923119/pexels-photo-8923119.jpeg?auto=compress&cs=tinysrgb&w=800'}
              alt={activity.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute top-4 right-4">
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  activity.status === 'ongoing'
                    ? 'bg-green-500 text-white'
                    : 'bg-blue-500 text-white'
                }`}
              >
                {activity.status === 'ongoing' ? 'Sedang Berlangsung' : 'Selesai'}
              </span>
            </div>
          </div>

          <div className="p-6">
            <h3 className="text-xl font-bold text-[#1B2B1A] mb-3 line-clamp-2 group-hover:text-[#1E7A2F] transition-colors">
              {activity.title}
            </h3>

            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-gray-600">
                <Calendar className="w-4 h-4 mr-2 text-[#1E7A2F]" />
                {formatDate(activity.activity_date)}
              </div>
              {activity.location && (
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mr-2 text-[#1E7A2F]" />
                  {activity.location}
                </div>
              )}
            </div>

            <p className="text-sm text-gray-600 mb-4 line-clamp-2">
              {activity.description}
            </p>

            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/kegiatan/${activity.slug}`);
              }}
              className="flex items-center text-[#1E7A2F] font-semibold text-sm group-hover:gap-3 gap-2 transition-all"
            >
              Lihat Detail
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
