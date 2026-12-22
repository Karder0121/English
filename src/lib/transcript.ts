import type { Line } from "@/data/roadmap/videos";

// Đọc bản chép lời người học dán vào: kiểu copy từ YouTube ("0:05" rồi tới câu), .srt hoặc .vtt.
const STAMP = /^(?:(\d{1,2}):)?(\d{1,2}):(\d{2})(?:[.,](\d{1,3}))?/;
const RANGE = /^(\S+)\s*-->\s*(\S+)/;
// YouTube đôi khi chép kèm dòng đọc cho người khiếm thị, ví dụ "1 minute, 5 seconds"
const SPOKEN = /^(?:\d+ (?:hours?|minutes?|seconds?|giờ|phút|giây)[, ]*)+/i;
const MAX_LINES = 1500;

const seconds = (s: string) => {
  const m = s.match(STAMP);
  return m ? +(m[1] ?? 0) * 3600 + +m[2] * 60 + +m[3] + (m[4] ? +`0.${m[4]}` : 0) : null;
};
const clean = (s: string) =>
  s.replace(/<[^>]+>|\[[^\]]*\]|♪|>>/g, " ").split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).join(" ");

export function parseTranscript(raw: string): Line[] {
  const cues: { from: number; to?: number; text: string }[] = [];
  for (const row of raw.split(/\r?\n/)) {
    const line = row.trim();
    const range = line.match(RANGE);
    const from = seconds(line);
    if (range && from !== null) cues.push({ from, to: seconds(range[2]) ?? undefined, text: "" });
    else if (from !== null) cues.push({ from, text: line.replace(STAMP, "").trim().replace(SPOKEN, "") });
    else if (cues.length && !/^\d+$/.test(line)) cues[cues.length - 1].text += ` ${line.replace(SPOKEN, "")}`;
  }
  const good = cues.map((c) => ({ ...c, text: clean(c.text) })).filter((c) => c.text).sort((a, b) => a.from - b.from).slice(0, MAX_LINES);
  return toLines(good);
}

// Lời thoại do AI nghe và chép, mốc giờ dạng "1:05.3".
export type AiLine = { start?: string; end?: string; en?: string; vi?: string };
export function linesFromAi(list: AiLine[]): Line[] {
  const cues = list.flatMap((l) => {
    const from = seconds(String(l.start ?? ""));
    const text = clean(String(l.en ?? ""));
    return from === null || !text ? [] : [{ from, to: seconds(String(l.end ?? "")) ?? undefined, text, vi: String(l.vi ?? "").trim() || undefined }];
  });
  return toLines(cues.sort((a, b) => a.from - b.from).slice(0, MAX_LINES));
}

type Cue = { from: number; to?: number; text: string; vi?: string };
function toLines(good: Cue[]): Line[] {
  return good.map((c, i) => {
    const words = c.text.split(" ");
    const next = good[i + 1]?.from ?? Infinity;
    const to = Math.max(c.from + 0.5, Math.min(c.to ?? Infinity, next, c.from + 1.5 + words.length * 0.6));
    // không có giờ từng từ: chia theo độ dài chữ
    const total = words.reduce((n, w) => n + w.length + 1, 0);
    let past = 0;
    const w = words.map((x) => { const at = c.from + ((to - c.from) * past) / total; past += x.length + 1; return Math.round(at * 100) / 100; });
    return { from: c.from, to, en: c.text, ...(c.vi && { vi: c.vi }), w };
  });
}

export function youtubeId(input: string): string | null {
  const s = input.trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  try {
    const u = new URL(/^https?:/.test(s) ? s : `https://${s}`);
    const host = u.hostname.replace(/^(www|m|music)\./, "");
    const id = host === "youtu.be" ? u.pathname.slice(1).split("/")[0]
      : host === "youtube.com" ? u.searchParams.get("v") ?? u.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]+)/)?.[1] : null;
    return id && /^[\w-]{11}$/.test(id) ? id : null;
  } catch { return null; }
}
