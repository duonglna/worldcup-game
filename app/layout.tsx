import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { Trophy } from "lucide-react";
import "./globals.css";
import { AuthButton } from "@/components/AuthButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "World Cup 2026 — Predict & Play",
  description: "Dự đoán World Cup 2026, chơi quiz, sút penalty",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gradient-to-br from-green-950 via-green-900 to-emerald-950 text-zinc-100">
        <header className="border-b border-white/10 bg-black/30 backdrop-blur">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <Trophy className="w-6 h-6 text-yellow-400 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-lg">World Cup 2026</span>
            </Link>
            <nav className="flex items-center gap-4 text-sm">
              <Link href="/bracket" className="hover:text-yellow-400 transition">Bracket</Link>
              <Link href="/quiz" className="hover:text-yellow-400 transition">Quiz</Link>
              <Link href="/penalty" className="hover:text-yellow-400 transition">Penalty</Link>
              <Link href="/leaderboard" className="hover:text-yellow-400 transition">BXH</Link>
              <AuthButton />
            </nav>
          </div>
        </header>
        <main className="flex-1 flex flex-col">{children}</main>
      </body>
    </html>
  );
}
