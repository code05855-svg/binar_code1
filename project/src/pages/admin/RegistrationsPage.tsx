import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from '../../context/RouterContext';
import { supabase } from '../../lib/supabase';

export default function RegistrationsPage() {
  const { user } = useAuth();
  const { navigate } = useRouter();
  const [regs, setRegs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || user.role !== 'admin') return navigate('/admin/login');
    fetchRegs();
  }, [user, navigate]);

  async function fetchRegs() {
    setLoading(true);
    const { data } = await supabase.from('santri_registrations').select('*').order('applied_at', { ascending: false });
    setRegs(data || []);
    setLoading(false);
  }

  async function updateStatus(id: string, status: string) {
    await supabase.from('santri_registrations').update({ status, processed_by: user?.id, processed_at: new Date().toISOString() }).eq('id', id);
    fetchRegs();
  }

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="p-6 bg-white rounded-2xl shadow">
      <h2 className="text-xl font-bold mb-4">Pendaftaran Santri</h2>
      {loading ? <p>Loading...</p> : (
        <div className="space-y-3">
          {regs.map((r) => (
            <div key={r.id} className="p-3 border rounded flex items-start justify-between">
              <div>
                <p className="font-semibold">{r.full_name}</p>
                <p className="text-sm text-gray-600">{r.email} — {r.guardian_phone}</p>
                <p className="text-sm">Status: <span className="font-medium">{r.status}</span></p>
              </div>
              <div className="space-x-2">
                <button className="px-3 py-1 bg-green-600 text-white rounded" onClick={() => updateStatus(r.id, 'accepted')}>Accept</button>
                <button className="px-3 py-1 bg-red-500 text-white rounded" onClick={() => updateStatus(r.id, 'rejected')}>Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
