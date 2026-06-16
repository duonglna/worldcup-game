'use client';

import { useEffect, useMemo, useState } from 'react';
import { TEAMS, makeKnockoutBracket, type BracketSlot, type Team } from '@/lib/worldcup-2026';
import { createClient } from '@/lib/supabase/client';
import { Save, RotateCcw, Trophy } from 'lucide-react';

type Picks = Record<number, Record<number, string>>; // round -> position -> teamId

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function BracketPage() {
  const [seeded, setSeeded] = useState(false);
  const [picks, setPicks] = useState<Picks>({ 1: {} });
  const [bracketName, setBracketName] = useState('My Bracket 2026');
  const [user, setUser] = useState<{ id: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user ? { id: data.user.id } : null));
  }, [supabase]);

  // Shuffle teams into R32 on first load
  const initialTeams = useMemo(() => shuffle(TEAMS).slice(0, 32), [seeded]);

  const slots: BracketSlot[] = useMemo(() => makeKnockoutBracket(initialTeams), [initialTeams]);

  // Determine auto-advanced winners from R32 → R16 → QF → SF → F
  function getTeamAt(round: number, position: number): Team | null {
    if (round === 1) {
      const slot = slots.find((s) => s.round === 1 && s.position === position);
      return slot?.team ?? null;
    }
    const pickId = picks[round]?.[position];
    if (!pickId) return null;
    return TEAMS.find((t) => t.id === pickId) ?? null;
  }

  function pick(round: number, position: number, team: Team) {
    setPicks((prev) => {
      const next: Picks = { ...prev, [round]: { ...(prev[round] || {}), [position]: team.id } };
      // Reset downstream rounds (they're no longer valid)
      for (let r = round + 1; r <= 5; r++) {
        if (next[r]) {
          const reset: Record<number, string> = {};
          // Keep only positions that don't depend on this round
          // Simpler: clear all of next rounds
          for (let p = 0; p < 32 / Math.pow(2, r); p++) {
            // wipe all downstream picks — they're stale
          }
          delete next[r];
        }
      }
      // Also need to wipe picks that depended on this round (downstream tree)
      return next;
    });
    setSavedMsg(null);
  }

  function reset() {
    setPicks({ 1: {} });
    setSeeded((s) => !s);
    setSavedMsg(null);
  }

  async function save() {
    if (!user) {
      setSavedMsg('Cần đăng nhập để lưu bracket.');
      return;
    }
    setSaving(true);
    const champion = picks[5]?.[0] ? TEAMS.find((t) => t.id === picks[5][0])?.name ?? null : null;
    const { error } = await supabase.from('brackets').insert({
      user_id: user.id,
      name: bracketName,
      picks,
      champion,
    });
    setSaving(false);
    setSavedMsg(error ? `Lỗi: ${error.message}` : 'Đã lưu bracket!');
  }

  const rounds: { num: number; label: string; count: number }[] = [
    { num: 1, label: 'Vòng 1/32', count: 32 },
    { num: 2, label: 'Vòng 1/16', count: 16 },
    { num: 3, label: 'Tứ kết', count: 8 },
    { num: 4, label: 'Bán kết', count: 4 },
    { num: 5, label: 'Chung kết', count: 2 },
  ];

  return (
    <div className="flex-1 px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Trophy className="text-yellow-400" /> Bracket Predictor
            </h1>
            <p className="text-sm text-zinc-400">WC 2026 · 32 đội · Click chọn đội thắng mỗi cặp</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <input
              value={bracketName}
              onChange={(e) => setBracketName(e.target.value)}
              className="px-3 py-1.5 rounded bg-black/30 border border-white/10 text-sm"
            />
            <button onClick={reset} className="btn-ghost text-sm flex items-center gap-1">
              <RotateCcw className="w-4 h-4" /> Reroll
            </button>
            <button onClick={save} disabled={saving} className="btn-primary text-sm flex items-center gap-1">
              <Save className="w-4 h-4" /> {saving ? 'Đang lưu...' : 'Lưu'}
            </button>
          </div>
        </div>

        {savedMsg && (
          <div className="mb-4 p-3 rounded bg-yellow-500/10 border border-yellow-500/20 text-sm">
            {savedMsg}
          </div>
        )}

        <div className="overflow-x-auto pb-4">
          <div className="flex gap-3 min-w-max">
            {rounds.map((r) => (
              <div key={r.num} className="flex flex-col gap-2 min-w-[170px]">
                <h3 className="text-xs uppercase tracking-wider text-zinc-400 font-semibold sticky top-0 bg-green-950/80 backdrop-blur py-1 z-10">
                  {r.label}
                </h3>
                {Array.from({ length: r.count }).map((_, pos) => {
                  const teamA = getTeamAt(r.num, pos);
                  const teamB = getTeamAt(r.num, pos ^ 1);
                  const winnerId = picks[r.num]?.[pos];
                  if (r.num === 1) {
                    return (
                      <div key={pos} className="card !p-2 !bg-white/5 text-sm">
                        <div className="font-semibold text-xs">
                          {teamA ? `${teamA.flag} ${teamA.name}` : '—'}
                        </div>
                      </div>
                    );
                  }
                  // Pair match
                  const isWinnerA = winnerId === teamA?.id && teamA;
                  const isWinnerB = winnerId === teamB?.id && teamB;
                  return (
                    <div key={pos} className="card !p-2 !bg-white/5 text-sm space-y-1">
                      {teamA ? (
                        <button
                          onClick={() => pick(r.num, pos, teamA)}
                          className={`w-full text-left px-2 py-1 rounded transition ${
                            isWinnerA
                              ? 'bg-yellow-500/30 ring-1 ring-yellow-400 font-bold'
                              : 'hover:bg-white/10'
                          }`}
                        >
                          {teamA.flag} {teamA.name}
                        </button>
                      ) : (
                        <div className="text-zinc-600 px-2">—</div>
                      )}
                      {teamB ? (
                        <button
                          onClick={() => pick(r.num, pos, teamB)}
                          className={`w-full text-left px-2 py-1 rounded transition ${
                            isWinnerB
                              ? 'bg-yellow-500/30 ring-1 ring-yellow-400 font-bold'
                              : 'hover:bg-white/10'
                          }`}
                        >
                          {teamB.flag} {teamB.name}
                        </button>
                      ) : (
                        <div className="text-zinc-600 px-2">—</div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
            <div className="flex flex-col gap-2 min-w-[170px]">
              <h3 className="text-xs uppercase tracking-wider text-yellow-400 font-bold sticky top-0 bg-green-950/80 backdrop-blur py-1 z-10">
                🏆 Vô địch
              </h3>
              {picks[5]?.[0] ? (
                <div className="card !p-3 bg-gradient-to-br from-yellow-500/20 to-amber-500/20 ring-1 ring-yellow-400">
                  <div className="text-2xl text-center">
                    {TEAMS.find((t) => t.id === picks[5][0])?.flag}
                  </div>
                  <div className="text-center font-bold mt-1">
                    {TEAMS.find((t) => t.id === picks[5][0])?.name}
                  </div>
                </div>
              ) : (
                <div className="card !p-3 text-zinc-500 text-center text-sm">Chưa có</div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-4 text-xs text-zinc-500 text-center">
          Mỗi lần chọn đội thắng ở vòng sau, các vòng tiếp theo sẽ reset. Click "Reroll" để bốc thăm lại.
        </div>
      </div>
    </div>
  );
}
