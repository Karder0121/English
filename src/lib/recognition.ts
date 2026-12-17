"use client";
import { useCallback, useRef, useState } from "react";

// Speech-to-text with the browser's built-in recognizer. It needs Google's (Chrome, Edge)
// or Apple's (Safari, with Siri/Dictation on) speech service. Browsers built on Chromium
// without that service (Brave, Cốc Cốc, Opera...) expose the API but always fail with "network".
type Rec = {
  lang: string; interimResults: boolean; maxAlternatives: number; continuous: boolean;
  start(): void; stop(): void; abort(): void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};

function getCtor(): (new () => Rec) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

// Browsers known to have the API but no working speech service.
export function browserWithoutSpeech(): string | null {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent;
  if (/coc_coc_browser/i.test(ua)) return "Cốc Cốc";
  if ((navigator as unknown as { brave?: unknown }).brave) return "Brave";
  if (/OPR\/|Opera/.test(ua)) return "Opera";
  if (/YaBrowser/.test(ua)) return "Yandex";
  if (/Vivaldi/.test(ua)) return "Vivaldi";
  return null;
}

const SWITCH = "Hãy mở web bằng Google Chrome hoặc Microsoft Edge để máy tự chấm phát âm.";

function message(code: string) {
  const isSafari = typeof navigator !== "undefined" && /Safari/.test(navigator.userAgent) && !/Chrome|Chromium|Edg/.test(navigator.userAgent);
  switch (code) {
    case "not-allowed":
      return "Web chưa được phép dùng micro. Bấm biểu tượng ổ khóa (hoặc micro) cạnh thanh địa chỉ, chọn Cho phép micro rồi tải lại trang. Trên máy Mac, vào thêm Cài đặt hệ thống → Quyền riêng tư & Bảo mật → Micro và bật cho trình duyệt.";
    case "audio-capture":
      return "Không tìm thấy micro. Kiểm tra micro hoặc tai nghe đã được cắm và chọn đúng trong cài đặt âm thanh của máy.";
    case "no-speech":
      return "Mình chưa nghe thấy gì. Bạn bấm micro rồi nói to, rõ hơn nhé.";
    case "service-not-allowed":
      return isSafari
        ? "Safari cần bật Siri hoặc Đọc chính tả (Cài đặt hệ thống → Bàn phím → Đọc chính tả) mới nhận được giọng nói. " + SWITCH
        : "Trình duyệt này không có dịch vụ nhận giọng nói. " + SWITCH;
    case "network":
    case "language-not-supported": {
      const b = browserWithoutSpeech();
      if (b) return `Trình duyệt ${b} không có dịch vụ nhận giọng nói. ${SWITCH}`;
      if (typeof navigator !== "undefined" && /Chrome\/|Edg\//.test(navigator.userAgent) && !/Electron|Claude\//.test(navigator.userAgent))
        return "Chrome/Edge không kết nối được dịch vụ nhận giọng nói của Google. Kiểm tra mạng (tắt VPN hoặc phần mềm chặn quảng cáo nếu có) rồi tải lại trang.";
      return `Trình duyệt này không kết nối được dịch vụ nhận giọng nói. ${SWITCH}`;
    }
    default:
      return "Không nhận được giọng nói, bạn thử lại nhé.";
  }
}

// Errors that will not go away by trying again in the same browser.
const SERVICE_ERRORS = ["network", "service-not-allowed", "language-not-supported"];

export function useRecognition() {
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");
  const [serviceDown, setServiceDown] = useState(false);
  const rec = useRef<Rec | null>(null);
  const known = browserWithoutSpeech();
  const supported = typeof window !== "undefined" && !!getCtor() && !known;

  const listen = useCallback(async (): Promise<string[]> => {
    const C = getCtor();
    if (!C) return [];
    setError("");
    // Ask for the microphone first, so a missing or blocked mic gets a clear message.
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true });
      s.getTracks().forEach((t) => t.stop());
    } catch (e) {
      setError(message((e as Error).name === "NotFoundError" ? "audio-capture" : "not-allowed"));
      return [];
    }
    return new Promise<string[]>((resolve) => {
      const r = new C();
      rec.current = r;
      r.lang = "en-US";
      r.interimResults = false;
      r.maxAlternatives = 5;
      r.continuous = false;
      let got: string[] = [];
      // never keep listening forever
      const timer = setTimeout(() => r.stop(), 12000);
      r.onresult = (e) => {
        const res = e.results[0];
        got = Array.from({ length: res.length }, (_, i) => res[i].transcript);
      };
      r.onerror = (e) => {
        if (e.error === "aborted") return;
        setError(message(e.error));
        if (SERVICE_ERRORS.includes(e.error)) setServiceDown(true);
      };
      r.onend = () => {
        clearTimeout(timer);
        setListening(false);
        resolve(got);
      };
      setListening(true);
      try {
        r.start();
      } catch {
        clearTimeout(timer);
        setListening(false);
        setError(message(""));
        resolve([]);
      }
    });
  }, []);
  const stop = useCallback(() => rec.current?.stop(), []);
  return { supported, serviceDown, unsupportedBrowser: known, listening, error, listen, stop };
}

// Records the learner's voice so they can compare it with the model (works in any modern browser).
export function useRecorder() {
  const [recording, setRecording] = useState(false);
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState("");
  const mr = useRef<MediaRecorder | null>(null);
  const start = useCallback(async () => {
    setError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const m = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      m.ondataavailable = (e) => chunks.push(e.data);
      m.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        setUrl((old) => {
          if (old) URL.revokeObjectURL(old);
          return URL.createObjectURL(new Blob(chunks, { type: m.mimeType }));
        });
        setRecording(false);
      };
      mr.current = m;
      m.start();
      setRecording(true);
      setTimeout(() => m.state === "recording" && m.stop(), 8000);
    } catch (e) {
      setError(message((e as Error).name === "NotFoundError" ? "audio-capture" : "not-allowed"));
    }
  }, []);
  const stop = useCallback(() => mr.current?.state === "recording" && mr.current.stop(), []);
  return { recording, url, error, start, stop };
}
