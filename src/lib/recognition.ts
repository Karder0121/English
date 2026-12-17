"use client";
import { useCallback, useRef, useState } from "react";

// Speech-to-text with the browser's built-in recognizer (Chrome, Edge, Safari).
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

export function useRecognition() {
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");
  const rec = useRef<Rec | null>(null);
  const supported = typeof window !== "undefined" && !!getCtor();

  const listen = useCallback(
    () =>
      new Promise<string[]>((resolve) => {
        const C = getCtor();
        if (!C) return resolve([]);
        const r = new C();
        rec.current = r;
        r.lang = "en-US";
        r.interimResults = false;
        r.maxAlternatives = 3;
        r.continuous = false;
        let got: string[] = [];
        r.onresult = (e) => {
          const res = e.results[0];
          got = Array.from({ length: res.length }, (_, i) => res[i].transcript);
        };
        r.onerror = (e) => {
          setError(
            e.error === "not-allowed" ? "Bạn cần cho phép web dùng micro (biểu tượng ổ khóa cạnh thanh địa chỉ)."
            : e.error === "no-speech" ? "Mình chưa nghe thấy gì, bạn thử nói lại to hơn nhé."
            : "Không nhận được giọng nói, bạn thử lại hoặc gõ câu trả lời.",
          );
        };
        r.onend = () => {
          setListening(false);
          resolve(got);
        };
        setError("");
        setListening(true);
        r.start();
      }),
    [],
  );
  const stop = useCallback(() => rec.current?.stop(), []);
  return { supported, listening, error, listen, stop };
}
