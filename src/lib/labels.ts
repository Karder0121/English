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

export const TOPIC_VI: Record<string, string> = {
  "Personal identification": "Thông tin cá nhân", "Free time, entertainment": "Giải trí", "Work and Jobs": "Công việc",
  Education: "Giáo dục", Shopping: "Mua sắm", "Objects and rooms": "Đồ vật và phòng ốc",
  "House and home, environment": "Nhà cửa, môi trường", "News, lifestyles and current affairs": "Tin tức, lối sống",
  "Food and drink": "Ăn uống", "Things in the town, shops and shopping": "Thành phố, cửa hàng", Travel: "Du lịch",
  "Travel and services vocab": "Du lịch và dịch vụ", "Health and body care": "Sức khỏe, cơ thể",
  "Hobbies and pastimes": "Sở thích", "Relations with other people": "Quan hệ xã hội", Services: "Dịch vụ",
  "Leisure activities": "Hoạt động thư giãn", "Family life": "Gia đình", "Nationalities and countries": "Quốc gia",
  Clothes: "Quần áo", Media: "Truyền thông", "Books and literature": "Sách, văn học", Weather: "Thời tiết",
  "Daily life": "Cuộc sống hằng ngày", Language: "Ngôn ngữ", Arts: "Nghệ thuật", Places: "Địa điểm",
  "Ways of travelling": "Phương tiện đi lại", "Personal information": "Thông tin cá nhân",
};
export const MAIN_TOPICS = Object.keys(TOPIC_VI).filter((t) => t !== "Personal information");
