export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correct: number; // index
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Ai là cầu thủ ghi nhiều bàn nhất trong lịch sử World Cup?',
    options: ['Miroslav Klose', 'Ronaldo (Brazil)', 'Gerd Müller', 'Just Fontaine'],
    correct: 0,
    explanation: 'Miroslav Klose (Đức) — 16 bàn qua 4 kỳ WC (2002, 2006, 2010, 2014).',
  },
  {
    id: 2,
    question: 'Đội nào vô địch World Cup 2022?',
    options: ['Pháp', 'Argentina', 'Brazil', 'Croatia'],
    correct: 1,
    explanation: 'Argentina thắng Pháp trong loạt penalty, chung kết 18/12/2022.',
  },
  {
    id: 3,
    question: 'World Cup 2026 được tổ chức ở đâu?',
    options: ['Qatar', 'Mỹ/Mexico/Canada', 'Brazil', 'Úc/NZ'],
    correct: 1,
    explanation: 'WC 2026 là lần đầu 3 nước đồng tổ chức: Mỹ, Mexico, Canada. 48 đội.',
  },
  {
    id: 4,
    question: 'Cầu thủ trẻ nhất ghi bàn ở World Cup là ai?',
    options: ['Pelé (1958)', 'Kylian Mbappé', 'Michael Owen', 'Lionel Messi'],
    correct: 0,
    explanation: 'Pelé ghi bàn ở tuổi 17 tại WC 1958 (Thụy Điển).',
  },
  {
    id: 5,
    question: 'World Cup 2026 có bao nhiêu đội tham dự?',
    options: ['32', '40', '48', '24'],
    correct: 2,
    explanation: 'Mở rộng từ 32 lên 48 đội, lần đầu tiên trong lịch sử WC.',
  },
  {
    id: 6,
    question: 'Đức vô địch World Cup mấy lần?',
    options: ['3', '4', '2', '5'],
    correct: 1,
    explanation: 'Đức vô địch 1954, 1974, 1990, 2014 — 4 lần.',
  },
  {
    id: 7,
    question: 'Trận chung kết nào có tỷ số cao nhất?',
    options: ['Brazil vs Italy 1970', 'France vs Croatia 2018', 'Germany vs Brazil 2014', 'Argentina vs France 2022'],
    correct: 0,
    explanation: 'Brazil 4-1 Italy năm 1970 tại Mexico — tỷ số cao nhất chung kết WC.',
  },
  {
    id: 8,
    question: 'Quốc gia nào là chủ nhà WC 2022?',
    options: ['UAE', 'Qatar', 'Saudi Arabia', 'Bahrain'],
    correct: 1,
    explanation: 'Qatar là chủ nhà WC 2022 — quốc gia Trung Đông đầu tiên.',
  },
  {
    id: 9,
    question: 'Cú "Bàn tay của Chúa" là ai thực hiện?',
    options: ['Maradona (1986)', 'Pelé (1970)', 'Ronaldo (1998)', 'Zidane (2006)'],
    correct: 0,
    explanation: 'Diego Maradona ghi bàn tay trận Argentina vs Anh 1986 (tứ kết).',
  },
  {
    id: 10,
    question: 'Sân vận động nào tổ chức chung kết WC 2022?',
    options: ['Maracanã', 'Lusail Stadium', 'Wembley', 'Azteca'],
    correct: 1,
    explanation: 'Lusail Iconic Stadium, Qatar — sức chứa 80,000 chỗ.',
  },
  {
    id: 11,
    question: 'Đội nào chưa bao giờ vô địch World Cup?',
    options: ['Brazil', 'Đức', 'Hà Lan', 'Argentina'],
    correct: 2,
    explanation: 'Hà Lan 3 lần vào chung kết (1974, 1978, 2010) đều thua — "cú vấp của giai cấp thống trị".',
  },
  {
    id: 12,
    question: 'World Cup đầu tiên tổ chức ở châu Á là ở đâu?',
    options: ['Nhật Bản/Hàn Quốc 2002', 'Qatar 2022', 'Trung Quốc (chưa tổ chức)', 'Iran 1978'],
    correct: 0,
    explanation: 'WC 2002 đồng tổ chức bởi Nhật Bản và Hàn Quốc.',
  },
  {
    id: 13,
    question: 'Ai là HLV của Argentina vô địch WC 2022?',
    options: ['Scaloni', 'Sampaoli', 'Bielsa', 'Sabella'],
    correct: 0,
    explanation: 'Lionel Scaloni dẫn dắt Argentina vô địch 2022 — trẻ nhất trong lịch sử WC khi đăng quang.',
  },
  {
    id: 14,
    question: 'Tổng số trận ở World Cup 2026 (48 đội)?',
    options: ['64', '80', '104', '128'],
    correct: 2,
    explanation: '48 đội = 12 bảng × 4 → 32 đội knockout → tổng 104 trận.',
  },
  {
    id: 15,
    question: 'Cầu thủ nào ghi hat-trick nhanh nhất WC?',
    options: ['Klose (2014)', 'Ronaldo Brazil (2002)', 'Bebeto (1994)', 'Gerd Müller (1970)'],
    correct: 0,
    explanation: 'Klose ghi 3 bàn trong ~7 phút trận Đức vs Brazil 2014 (7-1).',
  },
];
