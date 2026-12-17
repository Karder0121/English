"use client";
// Pronunciation with the browser's built-in voices (works offline, no API key).
export function speak(text: string, lang: "en-US" | "en-GB" = "en-US", rate = 0.9) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = rate;
  const voice = window.speechSynthesis.getVoices().find((v) => v.lang === lang);
  if (voice) u.voice = voice;
  window.speechSynthesis.speak(u);
}
