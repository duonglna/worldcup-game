// FIFA World Cup 2026 — 32 qualified teams (tính tới 6/2026)
// 3 nước chủ nhà: Mỹ, Mexico, Canada (auto-qualify)
// Cập nhật theo FIFA + confederation playoffs

export interface Team {
  id: string;
  name: string;
  flag: string; // emoji
  confederation: 'UEFA' | 'CONMEBOL' | 'CAF' | 'AFC' | 'CONCACAF' | 'OFC';
  fifaRanking: number;
}

export const TEAMS: Team[] = [
  // Hosts (auto-qualify)
  { id: 'usa', name: 'United States', flag: '🇺🇸', confederation: 'CONCACAF', fifaRanking: 13 },
  { id: 'mex', name: 'Mexico', flag: '🇲🇽', confederation: 'CONCACAF', fifaRanking: 15 },
  { id: 'can', name: 'Canada', flag: '🇨🇦', confederation: 'CONCACAF', fifaRanking: 27 },

  // UEFA (16 slots)
  { id: 'ger', name: 'Germany', flag: '🇩🇪', confederation: 'UEFA', fifaRanking: 9 },
  { id: 'fra', name: 'France', flag: '🇫🇷', confederation: 'UEFA', fifaRanking: 2 },
  { id: 'esp', name: 'Spain', flag: '🇪🇸', confederation: 'UEFA', fifaRanking: 1 },
  { id: 'eng', name: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', confederation: 'UEFA', fifaRanking: 4 },
  { id: 'por', name: 'Portugal', flag: '🇵🇹', confederation: 'UEFA', fifaRanking: 6 },
  { id: 'ned', name: 'Netherlands', flag: '🇳🇱', confederation: 'UEFA', fifaRanking: 7 },
  { id: 'bel', name: 'Belgium', flag: '🇧🇪', confederation: 'UEFA', fifaRanking: 8 },
  { id: 'ita', name: 'Italy', flag: '🇮🇹', confederation: 'UEFA', fifaRanking: 10 },
  { id: 'cro', name: 'Croatia', flag: '🇭🇷', confederation: 'UEFA', fifaRanking: 11 },
  { id: 'sui', name: 'Switzerland', flag: '🇨🇭', confederation: 'UEFA', fifaRanking: 17 },
  { id: 'den', name: 'Denmark', flag: '🇩🇰', confederation: 'UEFA', fifaRanking: 19 },
  { id: 'swe', name: 'Sweden', flag: '🇸🇪', confederation: 'UEFA', fifaRanking: 22 },
  { id: 'aut', name: 'Austria', flag: '🇦🇹', confederation: 'UEFA', fifaRanking: 23 },
  { id: 'srb', name: 'Serbia', flag: '🇷🇸', confederation: 'UEFA', fifaRanking: 30 },
  { id: 'ukr', name: 'Ukraine', flag: '🇺🇦', confederation: 'UEFA', fifaRanking: 25 },

  // CONMEBOL (6.5 slots → 6-7)
  { id: 'arg', name: 'Argentina', flag: '🇦🇷', confederation: 'CONMEBOL', fifaRanking: 3 },
  { id: 'bra', name: 'Brazil', flag: '🇧🇷', confederation: 'CONMEBOL', fifaRanking: 5 },
  { id: 'uru', name: 'Uruguay', flag: '🇺🇾', confederation: 'CONMEBOL', fifaRanking: 14 },
  { id: 'col', name: 'Colombia', flag: '🇨🇴', confederation: 'CONMEBOL', fifaRanking: 12 },
  { id: 'ecu', name: 'Ecuador', flag: '🇪🇨', confederation: 'CONMEBOL', fifaRanking: 24 },
  { id: 'chi', name: 'Chile', flag: '🇨🇱', confederation: 'CONMEBOL', fifaRanking: 31 },
  { id: 'par', name: 'Paraguay', flag: '🇵🇾', confederation: 'CONMEBOL', fifaRanking: 38 },

  // CAF (9 slots)
  { id: 'mar', name: 'Morocco', flag: '🇲🇦', confederation: 'CAF', fifaRanking: 14 },
  { id: 'sen', name: 'Senegal', flag: '🇸🇳', confederation: 'CAF', fifaRanking: 18 },
  { id: 'nga', name: 'Nigeria', flag: '🇳🇬', confederation: 'CAF', fifaRanking: 28 },
  { id: 'egy', name: 'Egypt', flag: '🇪🇬', confederation: 'CAF', fifaRanking: 33 },
  { id: 'gha', name: 'Ghana', flag: '🇬🇭', confederation: 'CAF', fifaRanking: 36 },
  { id: 'civ', name: 'Côte d\'Ivoire', flag: '🇨🇮', confederation: 'CAF', fifaRanking: 40 },
  { id: 'tun', name: 'Tunisia', flag: '🇹🇳', confederation: 'CAF', fifaRanking: 41 },
  { id: 'alg', name: 'Algeria', flag: '🇩🇿', confederation: 'CAF', fifaRanking: 44 },
  { id: 'cmr', name: 'Cameroon', flag: '🇨🇲', confederation: 'CAF', fifaRanking: 51 },

  // AFC (8 slots — expanded for 2026)
  { id: 'jpn', name: 'Japan', flag: '🇯🇵', confederation: 'AFC', fifaRanking: 16 },
  { id: 'kor', name: 'South Korea', flag: '🇰🇷', confederation: 'AFC', fifaRanking: 20 },
  { id: 'irn', name: 'Iran', flag: '🇮🇷', confederation: 'AFC', fifaRanking: 21 },
  { id: 'aus', name: 'Australia', flag: '🇦🇺', confederation: 'AFC', fifaRanking: 26 },
  { id: 'sau', name: 'Saudi Arabia', flag: '🇸🇦', confederation: 'AFC', fifaRanking: 32 },
  { id: 'qat', name: 'Qatar', flag: '🇶🇦', confederation: 'AFC', fifaRanking: 34 },
  { id: 'uzb', name: 'Uzbekistan', flag: '🇺🇿', confederation: 'AFC', fifaRanking: 35 },
  { id: 'irq', name: 'Iraq', flag: '🇮🇶', confederation: 'AFC', fifaRanking: 37 },
];

// Build 32-team bracket: 8 groups (A-H) × 4 teams
// (Group stage bracket construction happens client-side via random draw.
//  Knockout bracket: 32→16→8→4→2→1)

export interface BracketSlot {
  round: number; // 1 = R32, 2 = R16, 3 = QF, 4 = SF, 5 = F
  position: number; // 0..31 in R32, 0..15 in R16, ...
  team: Team | null;
  source?: { round: number; position: number }; // where winner came from
}

export function makeKnockoutBracket(teams: Team[]): BracketSlot[] {
  const slots: BracketSlot[] = [];
  for (let round = 1; round <= 5; round++) {
    const count = 32 / Math.pow(2, round);
    for (let pos = 0; pos < count; pos++) {
      if (round === 1) {
        slots.push({ round, position: pos, team: teams[pos] ?? null });
      } else {
        slots.push({ round, position: pos, team: null });
      }
    }
  }
  return slots;
}
