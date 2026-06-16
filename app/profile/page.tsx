'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const [user, setUser] = useState<{ id: string; email: string } | null>(null);
  const [username, setUsername] = useState('');
  const [favorite, setFavorite] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) {
        router.push('/auth');
        return;
      }
      setUser({ id: data.user.id, email: data.user.email || '' });
      const { data: profile } = await supabase
        .from('profiles')
        .select('username, favorite_team')
        .eq('id', data.user.id)
        .single();
      if (profile) {
        setUsername(profile.username || '');
        setFavorite(profile.favorite_team || '');
      }
    });
  }, [supabase, router]);

  async function save() {
    if (!user) return;
    setSaving(true);
    setMsg(null);
    const { error } = await supabase
      .from('profiles')
      .update({ username, favorite_team: favorite })
      .eq('id', user.id);
    setSaving(false);
    setMsg(error ? `Lỗi: ${error.message}` : 'Đã lưu!');
  }

  if (!user) return <div className="flex-1 flex items-center justify-center">Đang tải...</div>;

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-12">
      <div className="card max-w-md w-full">
        <h1 className="text-2xl font-bold mb-1">Hồ sơ</h1>
        <p className="text-sm text-zinc-400 mb-6">{user.email}</p>
        <div className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Tên hiển thị</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-black/30 border border-white/10 focus:border-yellow-400 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Đội yêu thích</label>
            <input
              value={favorite}
              onChange={(e) => setFavorite(e.target.value)}
              placeholder="vd: Germany 🇩🇪"
              className="w-full px-3 py-2 rounded-lg bg-black/30 border border-white/10 focus:border-yellow-400 outline-none"
            />
          </div>
          {msg && (
            <div className="text-sm text-yellow-300 bg-yellow-500/10 border border-yellow-500/20 rounded p-2">
              {msg}
            </div>
          )}
          <button onClick={save} disabled={saving} className="btn-primary w-full">
            {saving ? 'Đang lưu...' : 'Lưu'}
          </button>
        </div>
      </div>
    </div>
  );
}
