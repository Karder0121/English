"use client";
import { useCallback, useEffect, useRef, useState } from "react";

type YTPlayer = {
  seekTo(s: number, allow: boolean): void; playVideo(): void; pauseVideo(): void; getCurrentTime(): number; getDuration(): number;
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

const PLAYING = 1;
type Stretch = { from: number; to: number; loop: boolean };

// Trình phát YouTube chính thức. `t` là giây đang phát; play(from, to) chỉ phát một đoạn, có thể lặp lại.
export function useYouTube(videoId: string) {
  const box = useRef<HTMLDivElement>(null);
  const player = useRef<YTPlayer | null>(null);
  const stretch = useRef<Stretch | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);
  const [duration, setDuration] = useState(0);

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
        events: {
          onReady: () => !gone && setState("ready"),
          onError: () => !gone && setState("error"),
          onStateChange: (e: { data: number }) => !gone && setPlaying(e.data === PLAYING),
        },
      });
    }).catch(() => !gone && setState("error"));
    return () => { gone = true; player.current?.destroy(); player.current = null; stretch.current = null; host?.replaceChildren(); };
  }, [videoId]);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      const p = player.current;
      if (!p) return;
      const now = p.getCurrentTime();
      const s = stretch.current;
      setT(now);
      setDuration(p.getDuration());
      if (s && now >= s.to) {
        if (s.loop) p.seekTo(s.from, true);
        else { stretch.current = null; p.pauseVideo(); }
      }
    }, 60);
    return () => clearInterval(timer);
  }, [playing]);

  const pause = useCallback(() => player.current?.pauseVideo(), []);
  const resume = useCallback(() => { player.current?.unMute(); player.current?.playVideo(); }, []);
  // Không có "to" thì phát tiếp tới hết video.
  const play = useCallback((from: number, to?: number, loop = false, muted = false) => {
    const p = player.current;
    if (!p) return;
    stretch.current = to === undefined ? null : { from, to, loop };
    if (muted) p.mute(); else p.unMute();
    p.seekTo(from, true);
    setT(from);
    p.playVideo();
  }, []);
  const release = useCallback(() => { stretch.current = null; }, []);
  const setRate = useCallback((r: number) => player.current?.setPlaybackRate(r), []);
  return { box, state, playing, t, duration, play, pause, resume, release, setRate };
}
