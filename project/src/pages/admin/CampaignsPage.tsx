import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from '../../context/RouterContext';
import { supabase } from '../../lib/supabase';

export default function CampaignsPage() {
  const { user } = useAuth();
  const { navigate } = useRouter();
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', slug: '', short_description: '', goal_amount: '' });

  useEffect(() => {
    if (!user || user.role !== 'admin') return navigate('/admin/login');
    fetchCampaigns();
  }, [user, navigate]);

  async function fetchCampaigns() {
    setLoading(true);
    const { data } = await supabase.from('campaigns').select('*').order('created_at', { ascending: false });
    setCampaigns(data || []);
    setLoading(false);
  }

  async function createCampaign(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      title: form.title,
      slug: form.slug || form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      short_description: form.short_description,
      goal_amount: Number(form.goal_amount) || 0,
      status: 'draft',
    };
    await supabase.from('campaigns').insert(payload);
    setForm({ title: '', slug: '', short_description: '', goal_amount: '' });
    setShowForm(false);
    fetchCampaigns();
  }

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="p-6 bg-white rounded-2xl shadow">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Manajemen Kampanye</h2>
        <button onClick={() => setShowForm((s) => !s)} className="px-4 py-2 bg-green-600 text-white rounded">{showForm ? 'Batal' : 'Buat Kampanye'}</button>
      </div>

      {showForm && (
        <form onSubmit={createCampaign} className="space-y-3 mb-6">
          <input className="w-full p-2 border rounded" placeholder="Judul" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <input className="w-full p-2 border rounded" placeholder="Slug (opsional)" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
          <input className="w-full p-2 border rounded" placeholder="Ringkasan" value={form.short_description} onChange={(e) => setForm({ ...form, short_description: e.target.value })} />
          <input className="w-full p-2 border rounded" placeholder="Goal amount" value={form.goal_amount} onChange={(e) => setForm({ ...form, goal_amount: e.target.value })} />
          <div>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Simpan</button>
          </div>
        </form>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-600">
              <th className="py-2">Judul</th>
              <th>Goal</th>
              <th>Status</th>
              <th>Dibuat</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((c) => (
              <tr key={c.id} className="border-t">
                <td className="py-3">{c.title}</td>
                <td>{c.goal_amount}</td>
                <td>{c.status}</td>
                <td>{new Date(c.created_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
