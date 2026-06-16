'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Trophy } from 'lucide-react';

interface QuizRow {
  id: string;
  user_id: string;
  score: number;
  total: number;
  played_at: string;
  username: string | null;
}
interface MiniRow {
  id: string;
  user_id: string;
  mode: string;
  score: number;
  goals: number;
  shots: number;
  played_at: string;
  username: string | null;
}
interface BracketRow {
  id: string;
  user_id: string;
  name: string;
  champion: string | null;
  created_at: string;
  username: string | null;
}

export default function LeaderboardPage() {
  const [quiz, setQuiz] = useState<QuizRow[]>([]);
  const [mini, setMini] = useState<MiniRow[]>([]);
  const [brackets, setBrackets] = useState<BracketRow[]>([]);
  const [tab, setTab] = useState<'quiz' | 'penalty' | 'brackets'>('quiz');
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    Promise.all([
      supabase
        .from('quiz_scores')
        .select('id,user_id,score,total,played_at, profiles!quiz_scores_user_id_fkey(username)')
        .order('score', { ascending: false })
        .limit(20),
      supabase
        .from('mini_game_scores')
        .select('id,user_id,mode,score,goals,shots,played_at, profiles!mini_game_scores_user_id_fkey(username)')
        .eq('mode', 'penalty')
        .order('score', { ascending: false })
        .limit(20),
      supabase
        .from('brackets')
        .select('id,user_id,name,champion,created_at, profiles!brackets_user_id_fkey(username)')
        .order('created_at', { ascending: false })
        .limit(20),
    ]).then(([q, m, b]) => {
      setQuiz(
        (q.data || []).map((r) => ({
          ...r,
          username: (r as unknown as { profiles: { username: string | null } | null }).profiles?.username ?? null,
        })) as QuizRow[],
      );
      setMini(
        (m.data || []).map((r) => ({
          ...r,
          username: (r as unknown as { profiles: { username: string | null } | null }).profiles?.username ?? null,
        })) as MiniRow[],
      );
      setBrackets(
        (b.data || []).map((r) => ({
          ...r,
          username: (r as unknown as { profiles: { username: string | null } | null }).profiles?.username ?? null,
        })) as BracketRow[],
      );
      setLoading(false);
    });
  }, [supabase]);

  return (
    <div className="flex-1 px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
          <Trophy className="text-yellow-400" /> Bảng xếp hạng
        </h1>

        <div className="flex gap-2 mb-4 border-b border-white/10">
          {(['quiz', 'penalty', 'brackets'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 text-sm font-semibold transition ${
                tab === t
                  ? 'text-yellow-400 border-b-2 border-yellow-400'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {t === 'quiz' && '🧠 Quiz'}
              {t === 'penalty' && '⚽ Penalty'}
              {t === 'brackets' && '🏆 Brackets'}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center text-zinc-500 py-12">Đang tải...</div>
        ) : tab === 'quiz' ? (
          <QuizTable data={quiz} />
        ) : tab === 'penalty' ? (
          <PenaltyTable data={mini} />
        ) : (
          <BracketsTable data={brackets} />
        )}
      </div>
    </div>
  );
}

function QuizTable({ data }: { data: QuizRow[] }) {
  if (data.length === 0) return <Empty msg="Chưa có ai chơi quiz. Là người đầu tiên!" />;
  return (
    <table className="w-full text-sm">
      <thead className="text-xs text-zinc-400 uppercase">
        <tr>
          <th className="text-left py-2">#</th>
          <th className="text-left py-2">Người chơi</th>
          <th className="text-right py-2">Điểm</th>
          <th className="text-right py-2 hidden sm:table-cell">Ngày</th>
        </tr>
      </thead>
      <tbody>
        {data.map((r, i) => (
          <tr key={r.id} className="border-t border-white/5">
            <td className="py-2">
              {i === 0 && '🥇'}
              {i === 1 && '🥈'}
              {i === 2 && '🥉'}
              {i > 2 && <span className="text-zinc-500">{i + 1}</span>}
            </td>
            <td className="py-2">{r.username || 'ẩn danh'}</td>
            <td className="text-right py-2 font-bold text-yellow-400">
              {r.score}/{r.total}
            </td>
            <td className="text-right py-2 text-zinc-500 text-xs hidden sm:table-cell">
              {new Date(r.played_at).toLocaleDateString('vi-VN')}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function PenaltyTable({ data }: { data: MiniRow[] }) {
  if (data.length === 0) return <Empty msg="Chưa có ai sút penalty. Là người đầu tiên!" />;
  return (
    <table className="w-full text-sm">
      <thead className="text-xs text-zinc-400 uppercase">
        <tr>
          <th className="text-left py-2">#</th>
          <th className="text-left py-2">Người chơi</th>
          <th className="text-right py-2">Điểm</th>
          <th className="text-right py-2">Ghi</th>
          <th className="text-right py-2 hidden sm:table-cell">Ngày</th>
        </tr>
      </thead>
      <tbody>
        {data.map((r, i) => (
          <tr key={r.id} className="border-t border-white/5">
            <td className="py-2">
              {i === 0 && '🥇'}
              {i === 1 && '🥈'}
              {i === 2 && '🥉'}
              {i > 2 && <span className="text-zinc-500">{i + 1}</span>}
            </td>
            <td className="py-2">{r.username || 'ẩn danh'}</td>
            <td className="text-right py-2 font-bold text-yellow-400">{r.score}</td>
            <td className="text-right py-2">
              {r.goals}/{r.shots}
            </td>
            <td className="text-right py-2 text-zinc-500 text-xs hidden sm:table-cell">
              {new Date(r.played_at).toLocaleDateString('vi-VN')}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function BracketsTable({ data }: { data: BracketRow[] }) {
  if (data.length === 0) return <Empty msg="Chưa có bracket nào được lưu." />;
  return (
    <table className="w-full text-sm">
      <thead className="text-xs text-zinc-400 uppercase">
        <tr>
          <th className="text-left py-2">Người chơi</th>
          <th className="text-left py-2">Tên bracket</th>
          <th className="text-left py-2">Vô địch dự đoán</th>
          <th className="text-right py-2 hidden sm:table-cell">Ngày</th>
        </tr>
      </thead>
      <tbody>
        {data.map((r) => (
          <tr key={r.id} className="border-t border-white/5">
            <td className="py-2">{r.username || 'ẩn danh'}</td>
            <td className="py-2">{r.name}</td>
            <td className="py-2 text-yellow-400">{r.champion || '—'}</td>
            <td className="text-right py-2 text-zinc-500 text-xs hidden sm:table-cell">
              {new Date(r.created_at).toLocaleDateString('vi-VN')}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Empty({ msg }: { msg: string }) {
  return (
    <div className="text-center text-zinc-500 py-12 card">{msg}</div>
  );
}
