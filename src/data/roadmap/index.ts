// Lộ trình giao tiếp 30 ngày: 6 chặng, mỗi chặng 5 ngày và 1 bài kiểm tra (đạt khi đúng từ 80%).
// Muốn đổi câu của ngày nào thì sửa DAYS; muốn đổi nội dung câu thì sửa items.ts.
import { ITEMS, type Item } from "./items";
import { DIALOGUES } from "./dialogues";
import { TRANSLATIONS, REPLIES } from "./tests";

export type { Item };
export const PASS = 80;
export const DAYS_PER_STAGE = 5;

export type Stage = { n: number; title: string; art: "talk" | "cup" | "sign" | "phone" | "home" | "mic"; can: string };
export const STAGES: Stage[] = [
  { n: 1, title: "Mở lời", art: "talk", can: "Giới thiệu bản thân, gia đình, và xin người khác nói lại khi nghe không kịp." },
  { n: 2, title: "Ăn uống, mua sắm", art: "cup", can: "Gọi món, hỏi giá, trả tiền và báo khi bị nhầm món." },
  { n: 3, title: "Đi lại", art: "sign", can: "Hỏi đường, đi taxi, làm thủ tục sân bay và báo phòng khách sạn hỏng đồ." },
  { n: 4, title: "Hẹn hò, gọi điện", art: "phone", can: "Rủ bạn đi chơi, đổi giờ hẹn, từ chối khéo và nói chuyện điện thoại." },
  { n: 5, title: "Sống và làm việc", art: "home", can: "Thuê phòng, đi khám, hỏi hạn chót và hỏi khi nào được trả tiền." },
  { n: 6, title: "Nói tự nhiên", art: "mic", can: "Kể chuyện, nêu giả định và nói liền 2 phút về một chủ đề." },
];

// "f12" = cả 3 câu của khung số 12; "quanan.5-8" = câu 5 đến 8 của nhóm; "pv.10" = một câu.
const DAY_SPECS: [title: string, spec: string][] = [
  ["Chào hỏi", "f1 chao.1-7"],
  ["Khi không nghe kịp", "f13 khongkip.1-7"],
  ["Làm quen, hỏi nghề nghiệp", "f2 f21 f31 chao.8-10"],
  ["Gia đình và sở thích", "f7 giadinh.1-8"],
  ["Nói điều mình cần", "f4 f5 khongkip.8-10"],

  ["Gọi cà phê", "f11 f12 f15 quanan.5 quanan.8"],
  ["Ăn ở nhà hàng", "f32 f33 quanan.1-4 quanan.6-7"],
  ["Nhầm món và phản ứng nhanh", "quanan.9-10 pu.1-8"],
  ["Mua quần áo", "f25 f30 muasam.1-5"],
  ["Trả giá, trả tiền", "f35 muasam.6-10"],

  ["Hỏi đường", "f24 f28 duong.1-5"],
  ["Đi taxi, đi tàu xe", "f26 duong.6-10 pv.11 pv.24"],
  ["Ở sân bay", "f3 sanbay.1-5 pv.4 pv.10"],
  ["Ở khách sạn", "f29 sanbay.6-10 pv.5 pv.12"],
  ["Khi có sự cố trên đường", "f6 f14 f46 pv.3 pv.13 pv.17 pv.23"],

  ["Rủ đi chơi", "f17 f18 rure.1-5"],
  ["Chốt giờ hẹn", "f19 f41 rure.6-10"],
  ["Gọi điện thoại", "f16 f40 dienthoai.1-6"],
  ["Nhắn tin, báo tin", "f22 dienthoai.7-10 dem.1-3"],
  ["Tán gẫu", "f23 f27 dem.4-8"],

  ["Đi khám, mua thuốc", "f20 suckhoe.1-10"],
  ["Thuê nhà", "f38 f50 nuocngoai.1-5"],
  ["Ngân hàng, bưu điện", "f39 f43 f49 nuocngoai.6-8"],
  ["Việc và tiền", "f44 congviec.1-10"],
  ["Trao đổi với khách hàng", "f48 traodoi.1-8"],

  ["Nói về thói quen", "f8 f9 pv.1 pv.2 pv.8 pv.9 pv.28"],
  ["Kể lại chuyện đã xảy ra", "f10 f45 pv.14 pv.18 pv.20 pv.21 pv.22"],
  ["Cảm xúc và động viên", "f34 f36 f37 pv.16 pv.25"],
  ["Nói tắt như người bản xứ", "rg.1-10 pv.7 pv.30"],
  ["Giả định, cho lời khuyên", "f42 f47 pv.6 pv.15 pv.19 pv.26 pv.27 pv.29"],
];

function expand(spec: string): Item[] {
  return spec.split(" ").flatMap((part) => {
    if (/^f\d+$/.test(part)) return ITEMS.filter((i) => i.id.startsWith(part + "."));
    const [group, range] = part.split(".");
    const [a, b = a] = range.split("-").map(Number);
    return ITEMS.filter((i) => { const [g, n] = i.id.split("."); return g === group && +n >= a && +n <= b; });
  });
}

export type Day = { n: number; stage: number; title: string; items: Item[] };
export const DAYS: Day[] = DAY_SPECS.map(([title, spec], i) => ({ n: i + 1, stage: Math.floor(i / DAYS_PER_STAGE) + 1, title, items: expand(spec) }));

export const getDay = (n: number) => DAYS.find((d) => d.n === n);
export const getStage = (n: number) => STAGES.find((s) => s.n === n);
export const getDialogue = (n: number) => DIALOGUES[n];
export const daysOf = (stage: number) => DAYS.filter((d) => d.stage === stage);

const byId = new Map<string, Item>([...ITEMS, ...TRANSLATIONS].map((i) => [i.id, i]));
export const getItem = (id: string) => byId.get(id);
export { TRANSLATIONS, REPLIES };

/* ---------- mở khóa ---------- */
export type Progress = Record<string, number>; // "day-3" | "test-1" | "video-..." -> điểm cao nhất
export const passed = (p: Progress, stage: number) => (p[`test-${stage}`] ?? 0) >= PASS;
export const dayDone = (p: Progress, n: number) => p[`day-${n}`] !== undefined;
export const stageOpen = (p: Progress, stage: number) => stage === 1 || passed(p, stage - 1);
export function dayOpen(p: Progress, d: Day) {
  if (!stageOpen(p, d.stage)) return false;
  return (d.n - 1) % DAYS_PER_STAGE === 0 || passed(p, d.stage) || dayDone(p, d.n) || dayDone(p, d.n - 1);
}
// Việc cần làm tiếp theo: bài của ngày kế, bài kiểm tra, hoặc null khi đã xong cả lộ trình.
export function nextStep(p: Progress): { kind: "day" | "test"; n: number; title: string; href: string } | null {
  for (const s of STAGES) {
    if (passed(p, s.n)) continue;
    const d = daysOf(s.n).find((x) => !dayDone(p, x.n));
    if (d) return { kind: "day", n: d.n, title: `Ngày ${d.n}: ${d.title}`, href: `/giao-tiep/lo-trinh/${d.n}` };
    return { kind: "test", n: s.n, title: `Kiểm tra chặng ${s.n}: ${s.title}`, href: `/giao-tiep/lo-trinh/kiem-tra/${s.n}` };
  }
  return null;
}
