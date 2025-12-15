import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from '../../context/RouterContext';
import { supabase } from '../../lib/supabase';

export default function LogsPage() {
  const { user } = useAuth();
  const { navigate } = useRouter();
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || user.role !== 'admin') return navigate('/admin/login');
    fetchLogs();
  }, [user, navigate]);

  async function fetchLogs() {
    setLoading(true);
    const { data } = await supabase.from('admin_activity_logs').select('*').order('created_at', { ascending: false }).limit(200);
    setLogs(data || []);
    setLoading(false);
  }

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="p-6 bg-white rounded-2xl shadow">
      <h2 className="text-xl font-bold mb-4">Log Aktivitas Admin</h2>
      {loading ? <p>Loading...</p> : (
        <div className="space-y-2">
          {logs.map((l) => (
            <div key={l.id} className="p-3 border rounded">
              <p className="font-semibold">{l.action}</p>
              <p className="text-sm text-gray-600">{l.resource_type} — {l.resource_id}</p>
              <p className="text-xs text-gray-500">{new Date(l.created_at).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
