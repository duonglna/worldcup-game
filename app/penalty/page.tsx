'use client';

import { useEffect, useRef, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Goal, Crosshair, Trophy } from 'lucide-react';

type Phase = 'intro' | 'shooting' | 'kicker-turn' | 'finished';

interface Shot {
  goal: boolean;
  spot: { x: number; y: number };
  keeper: { x: number; y: number };
}

const SPOTS: { x: number; y: number; label: string; difficulty: number }[] = [
  { x: 0.2, y: 0.15, label: 'Trái cao', difficulty: 0.6 },
  { x: 0.5, y: 0.1, label: 'Giữa cao', difficulty: 0.5 },
  { x: 0.8, y: 0.15, label: 'Phải cao', difficulty: 0.6 },
  { x: 0.15, y: 0.45, label: 'Trái thấp', difficulty: 0.8 },
  { x: 0.5, y: 0.4, label: 'Giữa thấp', difficulty: 0.7 },
  { x: 0.85, y: 0.45, label: 'Phải thấp', difficulty: 0.8 },
];

const SHOTS_PER_ROUND = 5;

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function PenaltyPage() {
  const [phase, setPhase] = useState<Phase>('intro');
  const [shotsTaken, setShotsTaken] = useState<Shot[]>([]);
  const [currentShot, setCurrentShot] = useState<{ x: number; y: number } | null>(null);
  const [keeperPos, setKeeperPos] = useState<{ x: number; y: number } | null>(null);
  const [lastResult, setLastResult] = useState<{ goal: boolean; message: string } | null>(null);
  const [score, setScore] = useState(0);
  const [user, setUser] = useState<{ id: string } | null>(null);
  const [round, setRound] = useState(1);
  const [saving, setSaving] = useState(false);
  const supabase = createClient();
  const fieldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user ? { id: data.user.id } : null));
  }, [supabase]);

  function start() {
    setShotsTaken([]);
    setScore(0);
    setRound(1);
    setLastResult(null);
    setPhase('shooting');
  }

  function shoot(spot: typeof SPOTS[number]) {
    // AI keeper: random pick from 6 zones, weighted toward center
    const keeperSpot = pickRandom(SPOTS);
    const keeper: { x: number; y: number } = { x: keeperSpot.x, y: keeperSpot.y };

    // Goal logic: if keeper zone matches shot zone exactly → save (50%)
    // Otherwise → goal. Difficulty multiplier: harder corners more likely to be saved.
    const sameZone =
      Math.abs(keeper.x - spot.x) < 0.1 && Math.abs(keeper.y - spot.y) < 0.1;
    let goalChance = 0.7 - spot.difficulty * 0.2; // 0.7 - 0.16 = 0.54..0.7
    if (sameZone) goalChance -= 0.45; // big save chance

    const goal = Math.random() < goalChance;
    const shot: Shot = {
      goal,
      spot: { x: spot.x, y: spot.y },
      keeper,
    };
    setCurrentShot({ x: spot.x, y: spot.y });
    setKeeperPos(keeper);
    setShotsTaken((prev) => [...prev, shot]);
    if (goal) {
      setScore((s) => s + 10 + Math.round(spot.difficulty * 20)); // harder = more points
      setLastResult({ goal: true, message: `GOAL! +${10 + Math.round(spot.difficulty * 20)} điểm` });
    } else {
      setLastResult({ goal: false, message: 'Thủ môn cản phá!' });
    }
    setPhase('kicker-turn');

    setTimeout(() => {
      if (shotsTaken.length + 1 >= SHOTS_PER_ROUND * round) {
        finish();
      } else {
        setCurrentShot(null);
        setKeeperPos(null);
        setLastResult(null);
        setPhase('shooting');
      }
    }, 1500);
  }

  async function finish() {
    setPhase('finished');
    if (!user) return;
    setSaving(true);
    await supabase.from('mini_game_scores').insert({
      user_id: user.id,
      mode: 'penalty',
      score,
      goals: shotsTaken.filter((s) => s.goal).length,
      shots: shotsTaken.length,
    });
    setSaving(false);
  }

  if (phase === 'intro') {
    return (
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="card max-w-lg text-center">
          <Goal className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2">Penalty Shootout</h1>
          <p className="text-zinc-400 mb-4">
            {SHOTS_PER_ROUND} lượt sút. Chọn góc sút — thủ môn AI sẽ bay ngẫu nhiên.
            Sút góc khó = nhiều điểm hơn.
          </p>
          <div className="grid grid-cols-3 gap-2 text-xs mb-6 text-zinc-400">
            <div>🎯 Góc cao: dễ</div>
            <div>⚡ Góc thấp: khó</div>
            <div>💯 Tối đa 100/lượt</div>
          </div>
          <button onClick={start} className="btn-primary w-full flex items-center justify-center gap-2">
            <Crosshair className="w-4 h-4" /> Bắt đầu sút
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'finished') {
    const goals = shotsTaken.filter((s) => s.goal).length;
    return (
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="card max-w-lg text-center">
          <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2">Hết giờ!</h1>
          <p className="text-zinc-400 mb-1">
            Ghi: <span className="text-yellow-400 font-bold text-2xl">{goals}/{shotsTaken.length}</span> lượt
          </p>
          <p className="text-zinc-300 mb-6">
            Tổng điểm: <span className="text-yellow-400 font-bold">{score}</span>
          </p>
          {user && (
            <p className="text-xs text-zinc-500 mb-4">
              {saving ? 'Đang lưu...' : 'Đã lưu vào bảng xếp hạng'}
            </p>
          )}
          <button onClick={start} className="btn-primary w-full">
            Sút lại
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Goal className="text-yellow-400" /> Penalty Shootout
          </h1>
          <div className="text-right">
            <div className="text-xs text-zinc-400">Lượt {shotsTaken.length + 1}/{SHOTS_PER_ROUND * round}</div>
            <div className="text-yellow-400 font-bold">{score} điểm</div>
          </div>
        </div>

        {/* Field */}
        <div
          ref={fieldRef}
          className="relative w-full aspect-[3/4] bg-gradient-to-b from-emerald-700 to-emerald-900 rounded-xl overflow-hidden border-4 border-white/20 mb-4"
        >
          {/* Goal frame */}
          <div className="absolute top-0 left-[15%] right-[15%] h-[55%] border-4 border-white/90 border-b-0 rounded-t-md bg-black/30">
            {/* Net pattern */}
            <div className="absolute inset-0 opacity-30" style={{
              backgroundImage: 'repeating-linear-gradient(0deg, white 0 1px, transparent 1px 18px), repeating-linear-gradient(90deg, white 0 1px, transparent 1px 18px)',
            }} />
            {/* Goal zones (6) */}
            {SPOTS.map((s, i) => {
              const isShotSpot = currentShot && Math.abs(currentShot.x - s.x) < 0.05 && Math.abs(currentShot.y - s.y) < 0.05;
              return (
                <button
                  key={i}
                  onClick={() => phase === 'shooting' && shoot(s)}
                  disabled={phase !== 'shooting'}
                  className="absolute w-12 h-12 -ml-6 -mt-6 rounded-full border-2 border-white/40 hover:border-yellow-400 hover:bg-yellow-400/30 transition disabled:opacity-30"
                  style={{ left: `${s.x * 100}%`, top: `${s.y * 100}%` }}
                  title={s.label}
                >
                  {isShotSpot && <span className="text-2xl">⚽</span>}
                </button>
              );
            })}
            {/* Keeper */}
            {keeperPos && (
              <div
                className="absolute w-10 h-14 -ml-5 -mt-7 transition-all duration-300"
                style={{ left: `${keeperPos.x * 100}%`, top: `${keeperPos.y * 100}%` }}
              >
                <div className="text-3xl text-center">🧤</div>
              </div>
            )}
          </div>
          {/* Penalty spot */}
          <div className="absolute bottom-[15%] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-white" />
        </div>

        {lastResult && (
          <div className={`text-center text-lg font-bold mb-3 ${lastResult.goal ? 'text-green-400' : 'text-red-400'}`}>
            {lastResult.goal ? '⚽ ' : '🧤 '}{lastResult.message}
          </div>
        )}

        <div className="text-center text-xs text-zinc-500">
          Click 1 trong 6 vùng trong khung thành để chọn góc sút
        </div>
      </div>
    </div>
  );
}
