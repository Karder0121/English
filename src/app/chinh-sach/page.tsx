import type { Metadata } from "next";

export const metadata: Metadata = { title: "Điều khoản và Chính sách bảo mật · Lexi" };

// Plain-language terms and privacy policy. Keep in sync with what the site actually collects and which services it calls.
export default function Page() {
  return (
    <article className="max-w-3xl mx-auto card p-6 md:p-8 space-y-5 text-slate-700 leading-relaxed">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Điều khoản sử dụng và Chính sách bảo mật</h1>
        <p className="text-sm text-slate-500 mt-1">Cập nhật ngày 18/12/2026</p>
      </header>

      <section>
        <h2 className="font-semibold text-slate-900 mb-1">1. Lexi là gì</h2>
        <p>Lexi là website học tiếng Anh miễn phí do <b>Dương Hải</b> vận hành. Khi tạo tài khoản và sử dụng Lexi, bạn đồng ý với các điều khoản dưới đây.</p>
      </section>

      <section>
        <h2 className="font-semibold text-slate-900 mb-1">2. Dữ liệu Lexi thu thập</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li><b>Thông tin tài khoản:</b> tên hiển thị, email và mật khẩu. Mật khẩu được mã hóa một chiều, không ai (kể cả quản trị viên) đọc được.</li>
          <li><b>Tiến độ học:</b> kết quả bài test, từ đã học, điểm các bài luyện, điểm kinh nghiệm (XP) và chuỗi ngày học.</li>
          <li><b>Bài làm Nói và Viết</b> khi bạn bấm chấm điểm.</li>
          <li><b>Thông tin kỹ thuật:</b> địa chỉ IP và loại trình duyệt khi đăng nhập, dùng để giữ phiên đăng nhập và chống truy cập trái phép.</li>
        </ul>
        <p className="mt-2">Lexi chỉ dùng cookie cần thiết để giữ bạn đăng nhập. Lexi không dùng cookie quảng cáo và không bán dữ liệu của bạn.</p>
      </section>

      <section>
        <h2 className="font-semibold text-slate-900 mb-1">3. Dữ liệu được dùng để làm gì</h2>
        <p>Để lưu tiến độ học riêng cho bạn, gợi ý từ cần ôn, chấm bài, và bảo vệ tài khoản (ví dụ gửi email đặt lại mật khẩu). Lexi không gửi email quảng cáo.</p>
      </section>

      <section>
        <h2 className="font-semibold text-slate-900 mb-1">4. Dịch vụ bên ngoài Lexi sử dụng</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li><b>Vercel</b> (máy chủ web) và <b>Turso</b> (cơ sở dữ liệu) lưu trữ website và dữ liệu tài khoản.</li>
          <li><b>Anthropic (Claude)</b>: khi bạn bấm chấm bài Nói/Viết bằng AI, nội dung bài làm được gửi đến Anthropic để chấm. Lexi không gửi tên hay email của bạn kèm bài làm.</li>
          <li><b>Google Gemini</b>: với tài khoản được bật tính năng tự chép lời, link video YouTube bạn dán được gửi đến Google để AI nghe và chép lại. Lexi không gửi tên hay email của bạn kèm theo.</li>
          <li><b>Resend</b>: gửi email đặt lại mật khẩu (khi tính năng này được bật).</li>
          <li><b>Nhận dạng giọng nói</b> do trình duyệt của bạn cung cấp (ví dụ Chrome có thể gửi âm thanh đến Google để chuyển thành chữ). Lexi không lưu bản ghi âm.</li>
          <li><b>Free Dictionary API</b> và <b>MyMemory</b>: tra nghĩa, phiên âm và dịch câu ví dụ. Chỉ gửi từ hoặc câu tiếng Anh cần tra, không gửi thông tin cá nhân.</li>
          <li><b>YouTube</b> (chế độ hạn chế cookie) và <b>Google Docs</b>: hiển thị video trong lộ trình giao tiếp và học liệu của The Forum khi bạn mở.</li>
        </ul>
      </section>

      <section>
        <h2 className="font-semibold text-slate-900 mb-1">5. Lưu trữ và quyền của bạn</h2>
        <p>Dữ liệu được lưu trong thời gian bạn còn dùng tài khoản. Bạn có quyền xem, sửa hoặc yêu cầu xóa tài khoản và toàn bộ dữ liệu học. Hãy liên hệ người vận hành Lexi (Dương Hải) qua forumflashstudy.com, Lexi sẽ xóa trong vòng 7 ngày làm việc.</p>
        <p className="mt-2">Người dưới 16 tuổi nên sử dụng Lexi khi có sự đồng ý và hướng dẫn của cha mẹ hoặc người giám hộ.</p>
      </section>

      <section>
        <h2 className="font-semibold text-slate-900 mb-1">6. Quy định khi sử dụng</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>Mỗi người dùng một tài khoản, tự bảo mật mật khẩu của mình.</li>
          <li>Không dùng công cụ tự động để tạo tài khoản hàng loạt, gửi nội dung rác hay làm quá tải hệ thống.</li>
          <li>Lượt chấm bằng AI có giới hạn mỗi ngày để duy trì dịch vụ miễn phí.</li>
          <li>Nội dung bài học do Lexi biên soạn hoặc lấy từ các nguồn mở có ghi nguồn trên trang chủ. Đề luyện chỉ theo dạng đề TOEIC/IELTS, không phải đề thi chính thức. Kết quả trên Lexi không thay thế chứng chỉ chính thức.</li>
          <li>Lexi có thể khóa tài khoản vi phạm các quy định trên.</li>
        </ul>
      </section>

      <section>
        <h2 className="font-semibold text-slate-900 mb-1">7. Thay đổi chính sách</h2>
        <p>Khi chính sách thay đổi, Lexi sẽ cập nhật ngày ở đầu trang này.</p>
      </section>
    </article>
  );
}
