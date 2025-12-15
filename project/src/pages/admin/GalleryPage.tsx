import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from '../../context/RouterContext';
import { supabase } from '../../lib/supabase';

export default function GalleryPage() {
  const { user } = useAuth();
  const { navigate } = useRouter();
  const [photos, setPhotos] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ file_url: '', caption: '', activity_id: '', campaign_id: '' });

  useEffect(() => {
    if (!user || user.role !== 'admin') return navigate('/admin/login');
    fetchAll();
  }, [user, navigate]);

  async function fetchAll() {
    setLoading(true);
    const [pRes, aRes, cRes] = await Promise.all([
      supabase.from('gallery_photos').select('*').order('uploaded_at', { ascending: false }),
      supabase.from('activities').select('id,title').order('start_time', { ascending: false }),
      supabase.from('campaigns').select('id,title').order('created_at', { ascending: false }),
    ]);
    setPhotos(pRes.data || []);
    setActivities(aRes.data || []);
    setCampaigns(cRes.data || []);
    setLoading(false);
  }

  async function addPhoto(e: React.FormEvent) {
    e.preventDefault();
    await supabase.from('gallery_photos').insert({ ...form });
    setForm({ file_url: '', caption: '', activity_id: '', campaign_id: '' });
    fetchAll();
  }

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="p-6 bg-white rounded-2xl shadow">
      <h2 className="text-xl font-bold mb-4">Galeri Foto</h2>

      <form onSubmit={addPhoto} className="space-y-3 mb-6">
        <input className="w-full p-2 border rounded" placeholder="File URL" value={form.file_url} onChange={(e) => setForm({ ...form, file_url: e.target.value })} required />
        <input className="w-full p-2 border rounded" placeholder="Caption" value={form.caption} onChange={(e) => setForm({ ...form, caption: e.target.value })} />
        <select className="w-full p-2 border rounded" value={form.activity_id} onChange={(e) => setForm({ ...form, activity_id: e.target.value })}>
          <option value="">Pilih Kegiatan (opsional)</option>
          {activities.map((a) => <option key={a.id} value={a.id}>{a.title}</option>)}
        </select>
        <select className="w-full p-2 border rounded" value={form.campaign_id} onChange={(e) => setForm({ ...form, campaign_id: e.target.value })}>
          <option value="">Pilih Kampanye (opsional)</option>
          {campaigns.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
        </select>
        <div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Tambah Foto</button>
        </div>
      </form>

      {loading ? <p>Loading...</p> : (
        <div className="grid grid-cols-2 gap-4">
          {photos.map((p) => (
            <div key={p.id} className="border rounded p-2">
              <img src={p.file_url} alt={p.caption} className="w-full h-40 object-cover rounded mb-2" />
              <p className="text-sm font-semibold">{p.caption}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
