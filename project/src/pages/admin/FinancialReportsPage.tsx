import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from '../../context/RouterContext';
import { supabase } from '../../lib/supabase';

export default function FinancialReportsPage() {
  const { user } = useAuth();
  const { navigate } = useRouter();
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ title: '', period_start: '', period_end: '', file_url: '', amount: '' });

  useEffect(() => {
    if (!user || user.role !== 'admin') return navigate('/admin/login');
    fetchReports();
  }, [user, navigate]);

  async function fetchReports() {
    setLoading(true);
    const { data } = await supabase.from('financial_reports').select('*').order('uploaded_at', { ascending: false });
    setReports(data || []);
    setLoading(false);
  }

  async function uploadReport(e: React.FormEvent) {
    e.preventDefault();
    await supabase.from('financial_reports').insert({ title: form.title, period_start: form.period_start || null, period_end: form.period_end || null, file_url: form.file_url, amount: Number(form.amount) || 0, status: 'uploaded' });
    setForm({ title: '', period_start: '', period_end: '', file_url: '', amount: '' });
    fetchReports();
  }

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="p-6 bg-white rounded-2xl shadow">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Laporan Keuangan</h2>
      </div>

      <form onSubmit={uploadReport} className="space-y-3 mb-6">
        <input className="w-full p-2 border rounded" placeholder="Judul" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        <input type="date" className="w-full p-2 border rounded" value={form.period_start} onChange={(e) => setForm({ ...form, period_start: e.target.value })} />
        <input type="date" className="w-full p-2 border rounded" value={form.period_end} onChange={(e) => setForm({ ...form, period_end: e.target.value })} />
        <input className="w-full p-2 border rounded" placeholder="File URL (storage)" value={form.file_url} onChange={(e) => setForm({ ...form, file_url: e.target.value })} />
        <input className="w-full p-2 border rounded" placeholder="Amount" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
        <div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Upload</button>
        </div>
      </form>

      {loading ? <p>Loading...</p> : (
        <ul className="space-y-3">
          {reports.map((r) => (
            <li key={r.id} className="p-3 border rounded">
              <div className="flex justify-between">
                <div>
                  <p className="font-semibold">{r.title}</p>
                  <p className="text-sm text-gray-600">{r.period_start} — {r.period_end}</p>
                </div>
                <a href={r.file_url} target="_blank" rel="noreferrer" className="text-blue-600">Buka</a>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
