# Lexi – Website học tiếng Anh

Website học tiếng Anh cho người Việt: bài test đầu vào, học từ vựng bằng flashcard lặp lại ngắt quãng, giao tiếp theo tình huống, luyện 6 kỹ năng (Từ vựng, Dịch, Nghe, Đọc, Nói, Viết) với đề kiểu TOEIC/IELTS và chấm bài bằng AI. Mỗi tài khoản có tiến độ riêng. Dùng tốt trên điện thoại và máy tính.

Bản đang chạy: https://english-nu-nine.vercel.app

## Muốn sửa gì thì sửa ở đâu

| Muốn sửa | File |
|---|---|
| Chủ đề Giao tiếp cơ bản (A1–B1) | `src/data/conversation/index.ts` |
| Chủ đề Giao tiếp nâng cao (B2–C1) | `src/data/conversation/advanced.ts` |
| Lộ trình giao tiếp 30 ngày (chặng, ngày, câu mẫu, hội thoại, bài kiểm tra) | `src/data/roadmap/` |
| Video học theo chủ đề, kênh gợi ý | `src/data/roadmap/videos.ts` (lời thoại đóng sẵn chỉ của VOA Learning English, phạm vi công cộng) |
| Phiên âm IPA | `public/ipa.txt` (tạo từ CMU Pronouncing Dictionary, gói npm `cmu-pronouncing-dictionary`, giấy phép ISC) |
| Bài nghe chép chính tả | `src/data/listening.ts` |
| Đề TOEIC/IELTS gốc + bộ 1 | `src/data/exams/index.ts` |
| Bài đọc theo trình độ, đề đọc thêm | `src/data/exams/reading-1.ts`, `reading-2.ts` |
| Đề nghe thêm | `src/data/exams/listening-1.ts`, `listening-2.ts` |
| Đề Viết và câu hỏi Nói | `src/data/prompts.ts` |
| Học liệu từ The Forum (video, tài liệu) | `src/data/materials.ts` |
| Thứ tự các tab trong Luyện tập | `src/data/skills.ts` |
| Tên chủ đề từ vựng, màu trình độ | `src/lib/labels.ts` |
| Kho từ, câu ví dụ, câu dịch (tạo bằng script) | `src/data/vocab/*.json` |

## Cấu trúc thư mục

```
src/
  app/                 Các trang (mỗi thư mục là một đường dẫn trên web)
    page.tsx           Trang chủ
    learn/             Học từ (flashcard)
    giao-tiep/         Giao tiếp theo chủ đề
    luyen-tap/         Luyện tập: tu-vung, dich, nghe, doc, noi, viet
    placement/         Bài test đầu vào
    progress/          Tiến độ
    login/, signup/    Đăng nhập, đăng ký
    api/               Xử lý phía máy chủ (lưu tiến độ, chấm AI, ...)
  components/          Các khối giao diện dùng lại (thanh menu, trình phát đề, ...)
  data/                Toàn bộ nội dung học (xem bảng trên)
  db/                  Cấu trúc cơ sở dữ liệu (schema.ts) và kết nối
  lib/                 Hàm dùng chung: đăng nhập, lặp lại ngắt quãng, đọc/nhận giọng nói, ...
drizzle/               Các bước cập nhật cơ sở dữ liệu (tự chạy khi deploy)
data-src/              Dữ liệu gốc để tạo kho từ (CSV, nghĩa tiếng Việt)
scripts/               Script Python tạo file trong src/data/vocab từ data-src
```

## Công nghệ
- Next.js 16 (App Router) + Tailwind CSS 4, chạy trên Vercel
- Đăng nhập: better-auth (email + mật khẩu), có giới hạn số lần đăng nhập/đăng ký theo IP
- Cơ sở dữ liệu: Turso (SQLite trên mây), dùng SQLite trên máy cá nhân, qua Drizzle ORM
- Chấm Nói/Viết: Claude (Anthropic API), có giới hạn lượt chấm mỗi người và toàn trang mỗi ngày

## Biến môi trường (Vercel → Settings → Environment Variables)
| Tên | Bắt buộc | Ý nghĩa |
|---|---|---|
| `BETTER_AUTH_SECRET` | có | Chuỗi bí mật ngẫu nhiên cho đăng nhập |
| `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` | có | Cơ sở dữ liệu (Vercel Marketplace tự điền) |
| `ANTHROPIC_API_KEY` | không | Bật chấm Nói/Viết bằng AI. Không có thì trang tự chuyển sang bài mẫu + tự chấm |
| `GEMINI_API_KEY` | không | Tự chép lời thoại khi dán link YouTube (Google AI Studio). Không có thì người học tự dán lời thoại |
| `AUTO_VIDEO_EMAILS` | không | Email các tài khoản được dùng phần tự chép lời, cách nhau bằng dấu phẩy. Điều khoản của Google không cho mở cho trang có người dưới 18 tuổi |
| `RESEND_API_KEY` | nên có | Gửi email đặt lại mật khẩu qua Resend (resend.com) |
| `EMAIL_FROM` | nên có | Địa chỉ gửi, thuộc tên miền đã xác minh trên Resend, ví dụ `Lexi <no-reply@forumflashstudy.com>` |
| `AI_DAILY_LIMIT` | không | Số lượt chấm AI mỗi người mỗi ngày (mặc định 15) |
| `AI_SITE_DAILY_LIMIT` | không | Tổng lượt chấm AI toàn trang mỗi ngày (mặc định 300) |

Kiểm tra cấu hình: mở `/api/health` (chỉ báo thiếu biến nào và cơ sở dữ liệu có trả lời không, không hiện giá trị).

## Nguồn dữ liệu
- CEFR-J Wordlist v1.5 – Tono Laboratory, Tokyo University of Foreign Studies (ghi nguồn). https://github.com/openlanguageprofiles/olp-en-cefrj
- Octanove Vocabulary Profile C1/C2 v1.0 – CC BY-SA 4.0
- NGSL 1.2, NAWL 1.2, TSL 1.2, BSL 1.20 – Browne, Culligan & Phillips, CC BY-SA 4.0
- Câu ví dụ và câu dịch Anh–Việt: Tatoeba (https://tatoeba.org), CC BY 2.0 FR
- Định nghĩa, phiên âm, audio: Wiktionary qua Free Dictionary API (https://dictionaryapi.dev), CC BY-SA
- Nghĩa tiếng Việt, hội thoại, bài nghe, bài đọc, đề Nói/Viết, đề TOEIC/IELTS: Lexi tự soạn (đề thi chỉ theo đúng dạng, không lấy từ đề thật)

## Chạy trên máy
```bash
npm install
cp .env.example .env.local   # rồi điền BETTER_AUTH_SECRET bất kỳ (chuỗi dài ngẫu nhiên)
npx drizzle-kit migrate
npm run dev                  # mở http://localhost:3000
```

## Cập nhật kho từ vựng
```bash
python3 scripts/prep.py data-src/cefrj-vocabulary-profile-1.5.csv data-src/octanove-vocabulary-profile-c1c2-1.0.csv src/data/vocab/words.json
python3 scripts/merge_vi.py        # nghĩa tiếng Việt
python3 scripts/merge_lists.py     # thêm từ NGSL/NAWL/TSL/BSL
python3 scripts/merge_topics.py    # gắn chủ đề
python3 scripts/build_examples.py  # câu ví dụ (cần data-src/tatoeba_en_vi.tsv)
python3 scripts/build_sentences.py # câu cho phần Dịch
```

Khi đổi `src/db/schema.ts`: chạy `npm run db:generate` để tạo file trong `drizzle/`, rồi commit. Lần deploy sau sẽ tự áp dụng.
