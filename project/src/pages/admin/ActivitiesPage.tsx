import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from '../../context/RouterContext';
import { supabase } from '../../lib/supabase';

export default function ActivitiesPage() {
  const { user } = useAuth();
  const { navigate } = useRouter();
  const [activities, setActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', location: '', start_time: '', end_time: '' });

  useEffect(() => {
    if (!user || user.role !== 'admin') return navigate('/admin/login');
    fetchActivities();
  }, [user, navigate]);

  async function fetchActivities() {
    setLoading(true);
    const { data } = await supabase.from('activities').select('*').order('start_time', { ascending: false });
    setActivities(data || []);
    setLoading(false);
  }

  async function createActivity(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      title: form.title,
      location: form.location,
      start_time: form.start_time || null,
      end_time: form.end_time || null,
      is_public: true,
    };
    await supabase.from('activities').insert(payload);
    setForm({ title: '', location: '', start_time: '', end_time: '' });
    setShowForm(false);
    fetchActivities();
  }

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="p-6 bg-white rounded-2xl shadow">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Manajemen Kegiatan</h2>
        <button onClick={() => setShowForm((s) => !s)} className="px-4 py-2 bg-yellow-500 text-white rounded">{showForm ? 'Batal' : 'Tambah Kegiatan'}</button>
      </div>

      {showForm && (
        <form onSubmit={createActivity} className="space-y-3 mb-6">
          <input className="w-full p-2 border rounded" placeholder="Judul" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <input className="w-full p-2 border rounded" placeholder="Lokasi" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          <input type="datetime-local" className="w-full p-2 border rounded" value={form.start_time} onChange={(e) => setForm({ ...form, start_time: e.target.value })} />
          <input type="datetime-local" className="w-full p-2 border rounded" value={form.end_time} onChange={(e) => setForm({ ...form, end_time: e.target.value })} />
          <div>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Simpan</button>
          </div>
        </form>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul className="space-y-3">
          {activities.map((a) => (
            <li key={a.id} className="p-3 border rounded">{a.title} — {a.location} — {a.start_time ? new Date(a.start_time).toLocaleString() : '-'}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
