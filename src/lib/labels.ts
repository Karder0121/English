export const POS_VI: Record<string, string> = {
  noun: "danh từ", verb: "động từ", adjective: "tính từ", adverb: "trạng từ", pronoun: "đại từ",
  preposition: "giới từ", determiner: "từ hạn định", conjunction: "liên từ", number: "số từ",
  "modal auxiliary": "động từ khuyết thiếu", "be-verb": "động từ to be", "do-verb": "trợ động từ",
  "have-verb": "động từ have", interjection: "thán từ", "infinitive-to": "to (nguyên mẫu)",
};

export const LEVEL_COLOR: Record<string, string> = {
  A1: "bg-emerald-100 text-emerald-800", A2: "bg-lime-100 text-lime-800", B1: "bg-sky-100 text-sky-800",
  B2: "bg-indigo-100 text-indigo-800", C1: "bg-amber-100 text-amber-800", C2: "bg-rose-100 text-rose-800",
};

export const LEVEL_DESC: Record<string, string> = {
  A1: "Mới bắt đầu", A2: "Sơ cấp", B1: "Trung cấp", B2: "Trung cao cấp", C1: "Cao cấp", C2: "Thành thạo",
};

// Lexi topics (hand-tagged, see data-src/topics) and standard word lists (NGSL family, CC BY-SA 4.0).
export const TOPIC_VI: Record<string, string> = {
  people: "Con người, tính cách", feel: "Cảm xúc, thái độ", family: "Gia đình, các mối quan hệ", body: "Cơ thể, sức khỏe, y tế",
  food: "Ăn uống, nấu nướng", home: "Nhà cửa, đồ dùng", clothes: "Quần áo, thời trang", daily: "Sinh hoạt hằng ngày",
  shop: "Mua sắm, tiêu dùng", money: "Tiền bạc, tài chính, ngân hàng", work: "Công việc, nghề nghiệp", biz: "Kinh doanh, công ty, kinh tế",
  edu: "Giáo dục, học tập", lang: "Ngôn ngữ, giao tiếp", think: "Tư duy, ý kiến, tranh luận", tech: "Công nghệ, máy tính, internet",
  sci: "Khoa học, nghiên cứu", nature: "Thiên nhiên, động thực vật", env: "Môi trường, thời tiết, khí hậu", city: "Thành phố, địa điểm, xây dựng",
  transport: "Giao thông, phương tiện", travel: "Du lịch, khách sạn", sport: "Thể thao, vận động", leisure: "Giải trí, sở thích",
  arts: "Nghệ thuật, âm nhạc, văn học, phim", media: "Truyền thông, tin tức, quảng cáo", gov: "Chính trị, chính phủ, quân sự", law: "Pháp luật, tội phạm",
  society: "Xã hội, văn hóa, tôn giáo", time: "Thời gian, số đếm, đo lường", desc: "Mô tả: hình dáng, màu sắc, tính chất",
};
export const MAIN_TOPICS = Object.keys(TOPIC_VI);
export const LISTS_VI: Record<string, string> = {
  ngsl: "NGSL: 2.800 từ cốt lõi hay gặp nhất", tsl: "TOEIC: 1.250 từ hay gặp trong đề TOEIC", nawl: "IELTS học thuật: 960 từ (NAWL)",
  bsl: "Kinh doanh: 1.740 từ (Business Service List)",
};
// "list:tsl" style filter values select a word list, anything else a topic.
export function matchFilter(w: { topics: string[]; lists?: string[] }, f: string) {
  return f.startsWith("list:") ? !!w.lists?.includes(f.slice(5)) : w.topics.includes(f);
}
