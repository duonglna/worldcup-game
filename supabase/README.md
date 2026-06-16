# Supabase setup (chị cần làm 1 lần)

## 1. Tạo project
Vào https://app.supabase.com → New project → đặt tên (vd `worldcup-game`) → lưu **database password** an toàn.

## 2. Chạy SQL
Vào **SQL Editor** → New query → paste toàn bộ file `supabase/schema.sql` → Run.

## 3. Lấy credentials
Vào **Settings → API**:
- **Project URL** → copy vào `NEXT_PUBLIC_SUPABASE_URL`
- **anon public key** → copy vào `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## 4. Tạo `.env.local`
```bash
cd ~/projects/worldcup-game
cp .env.example .env.local
# Sửa 2 dòng trong .env.local bằng credentials vừa copy
```

## 5. Enable Email auth
Vào **Authentication → Providers → Email** → bật sẵn rồi (mặc định bật). Muốn Google/GitHub login thì bật thêm.

Xong. Chạy `npm run dev` là dùng được.
