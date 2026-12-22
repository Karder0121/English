"use client";
import { useCallback, useEffect, useRef, useState } from "react";

type YTPlayer = {
  seekTo(s: number, allow: boolean): void; playVideo(): void; pauseVideo(): void; getCurrentTime(): number; getPlayerState(): number;
  mute(): void; unMute(): void; setPlaybackRate(r: number): void; destroy(): void;
};
type YTApi = { Player: new (el: HTMLElement, o: object) => YTPlayer };
declare global { interface Window { YT?: YTApi; onYouTubeIframeAPIReady?: () => void } }

let loading: Promise<YTApi> | null = null;
function loadApi(): Promise<YTApi> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  loading ??= new Promise((resolve, reject) => {
    window.onYouTubeIframeAPIReady = () => resolve(window.YT!);
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.onerror = () => { loading = null; reject(new Error("youtube")); };
    document.head.append(s);
  });
  return loading;
}

// Trình phát YouTube chính thức, chỉ phát đúng một đoạn từ giây "from" tới giây "to".
export function useYouTube(videoId: string) {
  const box = useRef<HTMLDivElement>(null);
  const player = useRef<YTPlayer | null>(null);
  const cancel = useRef<(() => void) | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let gone = false;
    const host = box.current;
    const el = document.createElement("div");
    host?.append(el);
    loadApi().then((YT) => {
      if (gone) return;
      player.current = new YT.Player(el, {
        videoId, width: "100%", height: "100%", host: "https://www.youtube-nocookie.com",
        playerVars: { rel: 0, playsinline: 1, cc_load_policy: 0, controls: 0, disablekb: 1, origin: window.location.origin },
        events: { onReady: () => !gone && setState("ready"), onError: () => !gone && setState("error") },
      });
    }).catch(() => !gone && setState("error"));
    return () => { gone = true; cancel.current?.(); player.current?.destroy(); player.current = null; host?.replaceChildren(); };
  }, [videoId]);

  const stop = useCallback(() => { cancel.current?.(); player.current?.pauseVideo(); }, []);
  const playSegment = useCallback((from: number, to: number, opts: { rate?: number; muted?: boolean } = {}) => {
    const p = player.current;
    if (!p) return Promise.resolve();
    cancel.current?.();
    if (opts.muted) p.mute(); else p.unMute();
    p.setPlaybackRate(opts.rate ?? 1);
    p.seekTo(from, true);
    p.playVideo();
    return new Promise<void>((resolve) => {
      let started = false;
      const end = () => { clearInterval(t); clearTimeout(limit); cancel.current = null; resolve(); };
      const t = setInterval(() => {
        const now = p.getCurrentTime();
        if (now >= from - 0.5 && now < to) started = true;
        if (started && now >= to) { p.pauseVideo(); end(); }
      }, 50);
      // mạng chậm hoặc người học bấm dừng: không chờ mãi
      const limit = setTimeout(() => { p.pauseVideo(); end(); }, ((to - from) / (opts.rate ?? 1) + 15) * 1000);
      cancel.current = end;
    });
  }, []);
  return { box, state, playSegment, stop };
}
