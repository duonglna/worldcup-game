'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { User } from '@supabase/supabase-js';
import Link from 'next/link';

export function AuthButton() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setLoading(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, [supabase]);

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  if (loading) {
    return <div className="w-20 h-8 bg-white/10 rounded animate-pulse" />;
  }

  if (!user) {
    return (
      <Link href="/auth" className="btn-primary !py-1.5 !px-4 text-sm">
        Đăng nhập
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Link href="/profile" className="text-sm text-zinc-300 hover:text-yellow-400">
        {user.user_metadata?.username || user.email?.split('@')[0]}
      </Link>
      <button
        onClick={signOut}
        className="text-xs text-zinc-400 hover:text-red-400"
      >
        thoát
      </button>
    </div>
  );
}
