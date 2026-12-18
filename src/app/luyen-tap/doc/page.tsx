import ExamList from "@/components/exam/ExamList";

export default function Page() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">Luyện đọc</h1>
      <p className="text-slate-500 text-sm mb-5">
        Bài đọc hiểu theo trình độ A1–C1 và đề đọc theo đúng dạng TOEIC (Part 5 hoàn thành câu, Part 6 hoàn thành đoạn văn, Part 7 đọc hiểu) và IELTS Reading
        (True/False/Not Given, chọn đáp án, điền từ). Nộp bài xong có đáp án và giải thích bằng tiếng Việt cho từng câu.
      </p>
      <ExamList skill="reading" base="/luyen-tap/doc" />
    </div>
  );
}
