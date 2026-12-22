"use client";
import { useCallback, useEffect, useRef, useState } from "react";

// Thu nhiều đoạn ngắn bằng một lần mở micro, dùng cho phần lồng tiếng.
export function useDub() {
  const [error, setError] = useState("");
  const stream = useRef<MediaStream | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const endPlay = useRef<(() => void) | null>(null);
  const urls = useRef<string[]>([]);

  const close = useCallback(() => {
    if (recorder.current?.state === "recording") recorder.current.stop();
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
    audio.current?.pause();
    endPlay.current?.(); // pause() does not fire "ended", so release whoever is waiting
  }, []);
  useEffect(() => {
    const made = urls.current;
    return () => { close(); made.forEach((u) => URL.revokeObjectURL(u)); };
  }, [close]);

  const open = useCallback(async () => {
    setError("");
    try {
      if (typeof MediaRecorder === "undefined") throw new Error("unsupported");
      stream.current = await navigator.mediaDevices.getUserMedia({ audio: true });
      return true;
    } catch (e) {
      setError((e as Error).name === "NotFoundError" ? "Không tìm thấy micro trên máy này." : "Web chưa được phép dùng micro. Bấm biểu tượng ổ khóa cạnh thanh địa chỉ, cho phép micro rồi thử lại.");
      return false;
    }
  }, []);

  // Thu trong tối đa ms mili giây (hoặc tới khi gọi stopClip), trả về địa chỉ đoạn âm thanh.
  const clip = useCallback((ms: number) => new Promise<string | null>((resolve) => {
    if (!stream.current) return resolve(null);
    const m = new MediaRecorder(stream.current);
    const chunks: Blob[] = [];
    const t = setTimeout(() => m.state === "recording" && m.stop(), ms);
    m.ondataavailable = (e) => chunks.push(e.data);
    m.onstop = () => {
      clearTimeout(t);
      const url = URL.createObjectURL(new Blob(chunks, { type: m.mimeType }));
      urls.current.push(url);
      resolve(url);
    };
    recorder.current = m;
    m.start();
  }), []);
  const stopClip = useCallback(() => { if (recorder.current?.state === "recording") recorder.current.stop(); }, []);

  const play = useCallback((url: string) => new Promise<void>((resolve) => {
    const a = new Audio(url);
    audio.current = a;
    endPlay.current = resolve;
    a.onended = () => resolve();
    a.onerror = () => resolve();
    a.play().catch(() => resolve());
  }), []);

  return { error, open, clip, stopClip, play, close };
}
