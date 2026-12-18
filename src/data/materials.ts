// Study materials from The Forum Center (owner's own site: forumflashstudy.com).
export type Material = {
  id: string; title: string; desc: string; group: string; level: string;
  doc?: string; // Google Docs id
  youtube?: string; // video id
  source: string;
};

export const MATERIALS: Material[] = [
  {
    id: "ielts-analysis-1",
    title: "Phân tích bài IELTS (Tập 1)",
    desc: "Video đầu tiên trong chuỗi bài phân tích các bài mẫu IELTS của Huy Forum, kèm tài liệu đọc.",
    group: "IELTS", level: "Mọi trình độ",
    doc: "1tEFS7htapXX5ouczi3rc5NVoRXITtpH0LBxoZ86CaZY",
    youtube: "AZbZoyWUKjA",
    source: "https://www.forumflashstudy.com/hoc-lieu/hl-mwf744dy",
  },
];
export const getMaterial = (id: string) => MATERIALS.find((m) => m.id === id);
