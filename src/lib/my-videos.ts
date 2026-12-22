"use client";
import { useSyncExternalStore } from "react";
import type { Line } from "@/data/roadmap/videos";

// Video người học tự thêm: chỉ nằm trong trình duyệt của họ.
export type MyVideo = { youtube: string; title: string; lines: Line[]; at: number };
const KEY = "lexi-my-videos-v1";
const EMPTY: MyVideo[] = [];
const subs = new Set<() => void>();
let raw: string | null = null;
let list = EMPTY;

function read(): MyVideo[] {
  let now: string | null = null;
  try { now = localStorage.getItem(KEY); } catch { /* bị chặn: coi như trống */ }
  if (now !== raw) {
    raw = now;
    try { list = now ? JSON.parse(now) : EMPTY; } catch { list = EMPTY; }
  }
  return list;
}
function write(next: MyVideo[]) {
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { return false; }
  subs.forEach((f) => f());
  return true;
}
const subscribe = (f: () => void) => { subs.add(f); window.addEventListener("storage", f); return () => { subs.delete(f); window.removeEventListener("storage", f); }; };

export const useMyVideos = () => useSyncExternalStore(subscribe, read, () => EMPTY);
export const saveMyVideo = (v: MyVideo) => write([v, ...read().filter((x) => x.youtube !== v.youtube)].slice(0, 50));
export const removeMyVideo = (id: string) => write(read().filter((x) => x.youtube !== id));
