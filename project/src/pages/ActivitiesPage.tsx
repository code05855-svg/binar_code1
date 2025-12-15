import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Activity, GalleryPhoto } from '../types';
import { Calendar, MapPin, ArrowLeft, X } from 'lucide-react';
import { useRouter } from '../context/RouterContext';

export default function ActivitiesPage() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [loading, setLoading] = useState(true);
  const { navigate, currentPath } = useRouter();

  useEffect(() => {
    const slug = currentPath.split('/kegiatan/')[1];
    if (slug) {
      fetchActivityDetail(slug);
    } else {
      fetchActivities();
    }
  }, [currentPath]);

  async function fetchActivities() {
    try {
      const { data, error } = await supabase
        .from('activities')
        .select('*')
        .order('activity_date', { ascending: false });

      if (error) throw error;
      setActivities(data || []);
    } catch (error) {
      console.error('Error fetching activities:', error);
    } finally {
      setLoading(false);
    }
  }

  async function fetchActivityDetail(slug: string) {
    try {
      const { data: activity, error: activityError } = await supabase
        .from('activities')
        .select('*')
        .eq('slug', slug)
        .maybeSingle();

      if (activityError) throw activityError;

      if (activity) {
        setSelectedActivity(activity);

        const { data: activityPhotos, error: photosError } = await supabase
          .from('gallery_photos')
          .select('*')
          .eq('activity_id', activity.id)
          .order('display_order', { ascending: true });

        if (photosError) throw photosError;
        setPhotos(activityPhotos || []);
      }
    } catch (error) {
      console.error('Error fetching activity detail:', error);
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

  function getStatusBadge(status: string) {
    const badges = {
      upcoming: { text: 'Akan Datang', class: 'bg-blue-500' },
      ongoing: { text: 'Berlangsung', class: 'bg-green-500' },
      completed: { text: 'Selesai', class: 'bg-gray-500' },
    };
    const badge = badges[status as keyof typeof badges] || badges.completed;
    return (
      <span className={`${badge.class} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
        {badge.text}
      </span>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#FAFBF9] to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse space-y-8">
            <div className="h-12 bg-gray-200 rounded w-1/3"></div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="h-48 bg-gray-200 rounded mb-4"></div>
                  <div className="h-6 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (selectedActivity) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#FAFBF9] to-white">
        <div className="relative h-96 overflow-hidden">
          <img
            src={selectedActivity.thumbnail_url || 'https://images.pexels.com/photos/8923119/pexels-photo-8923119.jpeg?auto=compress&cs=tinysrgb&w=1200'}
            alt={selectedActivity.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

          <button
            onClick={() => navigate('/kegiatan')}
            className="absolute top-8 left-8 bg-white bg-opacity-20 backdrop-blur-md text-white px-4 py-2 rounded-lg hover:bg-opacity-30 transition-all flex items-center gap-2"
          >
            <ArrowLeft className="w-5 h-5" />
            Kembali
          </button>

          <div className="absolute bottom-8 left-0 right-0">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3 mb-4">
                {getStatusBadge(selectedActivity.status)}
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                {selectedActivity.title}
              </h1>
              <div className="flex flex-wrap items-center gap-6 text-white text-opacity-90">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <span>{formatDate(selectedActivity.activity_date)}</span>
                </div>
                {selectedActivity.location && (
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    <span>{selectedActivity.location}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
                <h2 className="text-2xl font-bold text-[#1B2B1A] mb-4">
                  Tentang Kegiatan
                </h2>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {selectedActivity.description}
                </p>
              </div>

              {photos.length > 0 && (
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h2 className="text-2xl font-bold text-[#1B2B1A] mb-6">
                    Galeri Foto
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {photos.map((photo) => (
                      <div
                        key={photo.id}
                        className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all"
                        onClick={() => setSelectedPhoto(photo)}
                      >
                        <img
                          src={photo.photo_url}
                          alt={photo.caption || 'Gallery'}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="absolute bottom-0 left-0 right-0 p-4">
                            <p className="text-white text-sm font-medium line-clamp-2">
                              {photo.caption}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-[#1E7A2F] to-[#2d9c47] rounded-2xl shadow-lg p-6 text-white">
                <h3 className="text-xl font-bold mb-4">Informasi Kegiatan</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-white text-opacity-80 mb-1">Status</p>
                    <p className="font-semibold">
                      {selectedActivity.status === 'upcoming'
                        ? 'Akan Datang'
                        : selectedActivity.status === 'ongoing'
                        ? 'Sedang Berlangsung'
                        : 'Selesai'}
                    </p>
                  </div>
                  <div>
                    <p className="text-white text-opacity-80 mb-1">Tanggal</p>
                    <p className="font-semibold">
                      {formatDate(selectedActivity.activity_date)}
                    </p>
                  </div>
                  {selectedActivity.location && (
                    <div>
                      <p className="text-white text-opacity-80 mb-1">Lokasi</p>
                      <p className="font-semibold">{selectedActivity.location}</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-[#1B2B1A] mb-4">
                  Dukung Program Kami
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Bantu kami melaksanakan lebih banyak kegiatan bermanfaat untuk santri
                </p>
                <button
                  onClick={() => navigate('/donasi')}
                  className="w-full bg-gradient-to-r from-[#FFC400] to-[#F6C300] text-[#1B2B1A] py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  Donasi Sekarang
                </button>
              </div>
            </div>
          </div>
        </div>

        {selectedPhoto && (
          <div
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <button
              className="absolute top-4 right-4 text-white p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-all"
              onClick={() => setSelectedPhoto(null)}
            >
              <X className="w-8 h-8" />
            </button>

            <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
              <img
                src={selectedPhoto.photo_url}
                alt={selectedPhoto.caption || 'Gallery'}
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
              />
              {selectedPhoto.caption && (
                <div className="bg-white bg-opacity-10 backdrop-blur-md mt-4 p-4 rounded-lg">
                  <p className="text-white text-center">{selectedPhoto.caption}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FAFBF9] to-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#1B2B1A] mb-4">
            Kegiatan Yayasan
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Berbagai kegiatan dan program yang dilaksanakan untuk pengembangan santri
            dan pemberdayaan umat
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer"
              onClick={() => navigate(`/kegiatan/${activity.slug}`)}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={activity.thumbnail_url || 'https://images.pexels.com/photos/8923119/pexels-photo-8923119.jpeg?auto=compress&cs=tinysrgb&w=800'}
                  alt={activity.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute top-4 right-4">
                  {getStatusBadge(activity.status)}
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

                <p className="text-sm text-gray-600 line-clamp-3">
                  {activity.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
