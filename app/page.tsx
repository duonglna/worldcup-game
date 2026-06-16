import Link from 'next/link';
import { Trophy, Brain, Goal, BarChart3 } from 'lucide-react';
import { TEAMS } from '@/lib/worldcup-2026';

export default function Home() {
  return (
    <div className="flex-1 px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <section className="text-center mb-16">
          <div className="inline-block text-6xl mb-4">🏆⚽</div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-3 bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
            World Cup 2026
          </h1>
          <p className="text-lg text-zinc-300 max-w-2xl mx-auto">
            Dự đoán nhà vô địch, chơi quiz, sút penalty. So tài với bạn bè trên bảng xếp hạng.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3 text-xs text-zinc-500">
            <span>{TEAMS.length} đội</span>·
            <span>3 mini game</span>·
            <span>Leaderboard online</span>
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-4 mb-12">
          <Link
            href="/bracket"
            className="card hover:border-yellow-400/50 hover:scale-[1.02] transition group"
          >
            <Trophy className="w-8 h-8 text-yellow-400 mb-3 group-hover:rotate-12 transition-transform" />
            <h2 className="text-xl font-bold mb-1">Bracket Predictor</h2>
            <p className="text-sm text-zinc-400">
              Chọn đội thắng từng cặp, từ vòng bảng đến chung kết. Lưu + share bracket.
            </p>
          </Link>

          <Link
            href="/quiz"
            className="card hover:border-yellow-400/50 hover:scale-[1.02] transition group"
          >
            <Brain className="w-8 h-8 text-yellow-400 mb-3 group-hover:rotate-12 transition-transform" />
            <h2 className="text-xl font-bold mb-1">World Cup Quiz</h2>
            <p className="text-sm text-zinc-400">
              15 câu hỏi về lịch sử, cầu thủ, kỷ lục. Điểm cao nhất lên bảng vàng.
            </p>
          </Link>

          <Link
            href="/penalty"
            className="card hover:border-yellow-400/50 hover:scale-[1.02] transition group"
          >
            <Goal className="w-8 h-8 text-yellow-400 mb-3 group-hover:rotate-12 transition-transform" />
            <h2 className="text-xl font-bold mb-1">Penalty Shootout</h2>
            <p className="text-sm text-zinc-400">
              5 lượt sút. Chọn góc sút, thủ môn bay ngược. Tính điểm theo độ khó.
            </p>
          </Link>
        </section>

        <section className="card">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-yellow-400" />
            <h3 className="font-bold">Cách chơi</h3>
          </div>
          <ol className="space-y-2 text-sm text-zinc-300">
            <li>1️⃣ <b>Đăng nhập/đăng ký</b> để lưu kết quả lên cloud</li>
            <li>2️⃣ <b>Bracket:</b> dự đoán từ vòng 1/32 → chung kết. Auto-advance khi chọn.</li>
            <li>3️⃣ <b>Quiz:</b> 15 câu random, có giải thích. Điểm lưu vào BXH.</li>
            <li>4️⃣ <b>Penalty:</b> 5 lượt sút, đối đầu thủ môn AI. Càng sát góc càng khó.</li>
          </ol>
        </section>
      </div>
    </div>
  );
}
