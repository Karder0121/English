"use client";
import { lookup } from "./dictionary";

// Pronunciation:
// 1. Single words: real human recordings from Wiktionary (via Free Dictionary API) when one exists.
// 2. Otherwise (and for sentences): the most natural voice the device offers, never the first robotic one.

const GOOD = /natural|neural|enhanced|premium|google|samantha|ava|allison|aria|jenny|guy|daniel|serena|karen|moira/i;
const BAD = /compact|espeak|fred|albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|superstar|trinoids|whisper|wobble|zarvox|junior|ralph|kathy|princess|bruce/i;

let voices: SpeechSynthesisVoice[] = [];
function loadVoices() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  voices = window.speechSynthesis.getVoices();
}
if (typeof window !== "undefined" && "speechSynthesis" in window) {
  loadVoices();
  window.speechSynthesis.addEventListener?.("voiceschanged", loadVoices);
}

function bestVoice(): SpeechSynthesisVoice | undefined {
  if (!voices.length) loadVoices();
  const en = voices.filter((v) => /^en[-_]/i.test(v.lang) && !BAD.test(v.name));
  const score = (v: SpeechSynthesisVoice) =>
    (GOOD.test(v.name) ? 10 : 0) + (/natural|neural|premium|enhanced/i.test(v.name) ? 10 : 0) +
    (/en[-_]US/i.test(v.lang) ? 3 : /en[-_]GB/i.test(v.lang) ? 2 : 0) + (v.localService ? 0 : 1);
  return en.sort((a, b) => score(b) - score(a))[0];
}

let current: HTMLAudioElement | null = null;

export function speakTTS(text: string, rate = 0.95) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const v = bestVoice();
  if (v) u.voice = v;
  u.lang = v?.lang ?? "en-US";
  u.rate = rate;
  window.speechSynthesis.speak(u);
}

export async function speak(text: string) {
  current?.pause();
  const isWord = /^[A-Za-z][A-Za-z'-]*$/.test(text.trim());
  if (isWord) {
    const entry = await lookup(text.trim());
    if (entry?.audio) {
      try {
        current = new Audio(entry.audio);
        await current.play();
        return;
      } catch {
        /* fall through to TTS */
      }
    }
  }
  speakTTS(text);
}
