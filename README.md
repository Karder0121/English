# Lexi – Website học tiếng Anh

Website học từ vựng tiếng Anh theo trình độ CEFR (A1–C2): bài test đầu vào, kho 8.648 từ, flashcard lặp lại ngắt quãng (SM-2), theo dõi tiến độ theo từng tài khoản. Dùng tốt trên điện thoại và máy tính.

## Công nghệ
- Next.js 16 (App Router) + Tailwind CSS 4
- Đăng nhập: better-auth (email + mật khẩu)
- Cơ sở dữ liệu: SQLite (máy cá nhân) / Turso (khi đưa lên mạng), qua Drizzle ORM

## Nguồn dữ liệu
- CEFR-J Wordlist v1.5 – Tono Laboratory, Tokyo University of Foreign Studies (miễn phí cho mục đích nghiên cứu và thương mại, cần ghi nguồn). https://github.com/openlanguageprofiles/olp-en-cefrj
- Octanove Vocabulary Profile C1/C2 v1.0 – CC BY-SA 4.0
- Định nghĩa, phiên âm, ví dụ, audio: Wiktionary qua Free Dictionary API (https://dictionaryapi.dev), CC BY-SA
- Nghĩa tiếng Việt: biên soạn cho Lexi (`data-src/vi_*.txt`), có cho toàn bộ 8.648 từ (A1–C2)
- Bài test đầu vào: phương pháp Yes/No (X_Lex/Y_Lex, Paul Meara) + câu hỏi ngữ pháp tự soạn theo CEFR

## Chạy trên máy
```bash
npm install
cp .env.example .env.local   # rồi điền BETTER_AUTH_SECRET bất kỳ (chuỗi dài ngẫu nhiên)
npx drizzle-kit migrate
npm run dev                  # mở http://localhost:3000
```

## Đưa lên mạng (Vercel + Turso, đều có gói miễn phí)
1. Tạo cơ sở dữ liệu Turso (https://turso.tech) hoặc thêm Turso từ Vercel Marketplace.
2. Import repo này vào Vercel, đặt biến môi trường:
   - `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` (Vercel Marketplace tự điền)
   - `BETTER_AUTH_SECRET` (chuỗi ngẫu nhiên dài)
3. Deploy. Lệnh build tự tạo bảng trong cơ sở dữ liệu.

## Cập nhật dữ liệu từ vựng
```bash
python3 scripts/prep.py data-src/cefrj-vocabulary-profile-1.5.csv data-src/octanove-vocabulary-profile-c1c2-1.0.csv src/data/words.json
python3 scripts/merge_vi.py
```
