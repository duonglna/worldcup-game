'use client';

import { useEffect, useState } from 'react';
import { QUIZ_QUESTIONS, type QuizQuestion } from '@/lib/quiz';
import { createClient } from '@/lib/supabase/client';
import { Brain, CheckCircle2, XCircle, RefreshCw } from 'lucide-react';

type Phase = 'intro' | 'playing' | 'finished';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function QuizPage() {
  const [phase, setPhase] = useState<Phase>('intro');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [user, setUser] = useState<{ id: string } | null>(null);
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user ? { id: data.user.id } : null));
  }, [supabase]);

  function start() {
    setQuestions(shuffle(QUIZ_QUESTIONS).slice(0, 10));
    setIdx(0);
    setScore(0);
    setPicked(null);
    setRevealed(false);
    setPhase('playing');
  }

  function pick(optIdx: number) {
    if (revealed) return;
    setPicked(optIdx);
    setRevealed(true);
    if (optIdx === questions[idx].correct) {
      setScore((s) => s + 1);
    }
  }

  function next() {
    if (idx + 1 >= questions.length) {
      setPhase('finished');
      saveScore();
    } else {
      setIdx((i) => i + 1);
      setPicked(null);
      setRevealed(false);
    }
  }

  async function saveScore() {
    if (!user) return;
    await supabase.from('quiz_scores').insert({
      user_id: user.id,
      score,
      total: questions.length,
    });
  }

  if (phase === 'intro') {
    return (
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="card max-w-lg text-center">
          <Brain className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2">World Cup Quiz</h1>
          <p className="text-zinc-400 mb-6">
            10 câu hỏi random về lịch sử, cầu thủ, kỷ lục. Mỗi câu đúng = 1 điểm.
          </p>
          <button onClick={start} className="btn-primary w-full">
            Bắt đầu
          </button>
          {!user && (
            <p className="text-xs text-zinc-500 mt-3">
              Đăng nhập để lưu điểm lên bảng xếp hạng
            </p>
          )}
        </div>
      </div>
    );
  }

  if (phase === 'finished') {
    return (
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="card max-w-lg text-center">
          <TrophyEmoji score={score} total={questions.length} />
          <h1 className="text-3xl font-bold mb-2 mt-4">Hoàn thành!</h1>
          <p className="text-zinc-400 mb-1">
            Điểm của bạn: <span className="text-yellow-400 font-bold text-2xl">{score}/{questions.length}</span>
          </p>
          {user ? (
            <p className="text-xs text-zinc-500 mb-6">Đã lưu vào bảng xếp hạng</p>
          ) : (
            <p className="text-xs text-zinc-500 mb-6">Đăng nhập để lưu điểm</p>
          )}
          <button onClick={start} className="btn-primary w-full flex items-center justify-center gap-2">
            <RefreshCw className="w-4 h-4" /> Chơi lại
          </button>
        </div>
      </div>
    );
  }

  const q = questions[idx];

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl">
        <div className="flex items-center justify-between mb-4 text-sm">
          <span className="text-zinc-400">
            Câu {idx + 1}/{questions.length}
          </span>
          <span className="text-yellow-400 font-bold">Điểm: {score}</span>
        </div>
        <div className="card">
          <h2 className="text-xl font-bold mb-6">{q.question}</h2>
          <div className="space-y-2">
            {q.options.map((opt, i) => {
              const isPicked = picked === i;
              const isCorrect = i === q.correct;
              const showCorrect = revealed && isCorrect;
              const showWrong = revealed && isPicked && !isCorrect;
              return (
                <button
                  key={i}
                  onClick={() => pick(i)}
                  disabled={revealed}
                  className={`w-full text-left px-4 py-3 rounded-lg border transition flex items-center justify-between ${
                    showCorrect
                      ? 'border-green-400 bg-green-500/20'
                      : showWrong
                      ? 'border-red-400 bg-red-500/20'
                      : isPicked
                      ? 'border-yellow-400 bg-yellow-500/10'
                      : 'border-white/10 hover:border-white/30 hover:bg-white/5'
                  }`}
                >
                  <span>{opt}</span>
                  {showCorrect && <CheckCircle2 className="w-5 h-5 text-green-400" />}
                  {showWrong && <XCircle className="w-5 h-5 text-red-400" />}
                </button>
              );
            })}
          </div>
          {revealed && (
            <div className="mt-4 p-3 rounded-lg bg-black/30 text-sm text-zinc-300">
              💡 {q.explanation}
            </div>
          )}
          {revealed && (
            <button onClick={next} className="btn-primary w-full mt-4">
              {idx + 1 >= questions.length ? 'Xem kết quả' : 'Câu tiếp theo →'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function TrophyEmoji({ score, total }: { score: number; total: number }) {
  const pct = score / total;
  if (pct >= 0.8) return <div className="text-7xl">🏆</div>;
  if (pct >= 0.5) return <div className="text-7xl">⚽</div>;
  return <div className="text-7xl">😅</div>;
}
