'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AuthPage() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);
    try {
      if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { username } },
        });
        if (error) throw error;
        setError(null);
        setSuccess('Đăng ký xong — check email xác nhận hoặc đăng nhập luôn.');
        setMode('signin');
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push('/');
        router.refresh();
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Có lỗi xảy ra');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-12">
      <div className="card w-full max-w-md">
        <h1 className="text-2xl font-bold mb-1 text-center">
          {mode === 'signin' ? 'Đăng nhập' : 'Đăng ký'}
        </h1>
        <p className="text-zinc-400 text-sm text-center mb-6">
          Lưu bracket + điểm quiz/penalty lên cloud
        </p>
        <form onSubmit={submit} className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="block text-sm mb-1">Tên hiển thị</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-black/30 border border-white/10 focus:border-yellow-400 outline-none"
                required
              />
            </div>
          )}
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-black/30 border border-white/10 focus:border-yellow-400 outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Mật khẩu (≥6 ký tự)</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              className="w-full px-3 py-2 rounded-lg bg-black/30 border border-white/10 focus:border-yellow-400 outline-none"
              required
            />
          </div>
          {error && (
            <div className="text-sm text-red-300 bg-red-500/10 border border-red-500/20 rounded p-2">
              {error}
            </div>
          )}
          {success && (
            <div className="text-sm text-green-300 bg-green-500/10 border border-green-500/20 rounded p-2">
              {success}
            </div>
          )}
          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Đang xử lý...' : mode === 'signin' ? 'Đăng nhập' : 'Đăng ký'}
          </button>
        </form>
        <div className="text-center text-sm mt-4 text-zinc-400">
          {mode === 'signin' ? (
            <>
              Chưa có tài khoản?{' '}
              <button onClick={() => setMode('signup')} className="text-yellow-400 hover:underline">
                Đăng ký
              </button>
            </>
          ) : (
            <>
              Đã có tài khoản?{' '}
              <button onClick={() => setMode('signin')} className="text-yellow-400 hover:underline">
                Đăng nhập
              </button>
            </>
          )}
        </div>
        <div className="text-center mt-4">
          <Link href="/" className="text-xs text-zinc-500 hover:text-zinc-300">
            ← Về trang chủ
          </Link>
        </div>
      </div>
    </div>
  );
}
