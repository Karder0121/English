import type { Stage } from "@/data/roadmap";

const ART: Record<Stage["art"], React.ReactNode> = {
  talk: <><rect width="100" height="100" fill="#ffe1d6" /><path d="M14 28q0-10 10-10h34q10 0 10 10v18q0 10-10 10H36L24 67V56q-10 0-10-10z" fill="#4338ca" /><path d="M42 50q0-8 8-8h28q8 0 8 8v16q0 8-8 8v11L67 74H50q-8 0-8-8z" fill="#ff8562" /><path d="M24 31h32M24 41h14M52 53h24M52 62h15" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></>,
  cup: <><rect width="100" height="100" fill="#d9d5ff" /><path d="M0 74h100v26H0z" fill="#8f87f0" /><path d="M30 34h40l-5 46q-1 5-6 5H41q-5 0-6-5z" fill="#fff" /><path d="M50 34h20l-5 46q-1 5-6 5h-9z" fill="#ece8fb" /><path d="M32.5 50h35l-2 17h-31z" fill="#ff8562" /><rect x="26" y="26" width="48" height="10" rx="4" fill="#2c2494" /><path d="M54 26l5-16h9" stroke="#2c2494" strokeWidth="4" fill="none" strokeLinecap="round" /></>,
  sign: <><rect width="100" height="100" fill="#cfe6ff" /><path d="M0 80q30-16 100-6v26H0z" fill="#8f87f0" /><rect x="47" y="20" width="6" height="66" fill="#2c2494" /><path d="M24 26h42l12 9-12 9H24z" fill="#ff8562" /><path d="M76 50H36l-12 9 12 9h40z" fill="#fff" /><path d="M32 35h26M44 59h24" stroke="#2c2494" strokeWidth="4" strokeLinecap="round" /></>,
  phone: <><rect width="100" height="100" fill="#ffe1d6" /><rect x="30" y="12" width="40" height="76" rx="9" fill="#2c2494" /><rect x="35" y="21" width="30" height="55" rx="3" fill="#fff" /><rect x="38" y="26" width="19" height="11" rx="5" fill="#d9d5ff" /><rect x="43" y="42" width="19" height="11" rx="5" fill="#4338ca" /><rect x="38" y="58" width="15" height="11" rx="5" fill="#ff8562" /><circle cx="50" cy="82" r="2.5" fill="#fff" /></>,
  home: <><rect width="100" height="100" fill="#cfe6ff" /><path d="M0 82h100v18H0z" fill="#8f87f0" /><rect x="54" y="22" width="30" height="62" fill="#4338ca" /><path d="M60 30h7v8h-7zM72 30h7v8h-7zM60 45h7v8h-7zM72 45h7v8h-7zM60 60h7v8h-7zM72 60h7v8h-7z" fill="#ffe1d6" /><path d="M12 56l24-20 24 20z" fill="#ff8562" /><path d="M18 55h36v29H18z" fill="#fff" /><path d="M31 65h11v19H31z" fill="#2c2494" /></>,
  mic: <><rect width="100" height="100" fill="#ffd9cc" /><circle cx="50" cy="44" r="34" fill="#ff8562" /><rect x="38" y="16" width="24" height="42" rx="12" fill="#2c2494" /><path d="M50 16q12 0 12 12v18q0 12-12 12z" fill="#4338ca" /><path d="M29 44q0 24 21 24t21-24M50 68v16M36 86h28" stroke="#2c2494" strokeWidth="5" fill="none" strokeLinecap="round" /></>,
};

export default function StageArt({ art, locked }: { art: Stage["art"]; locked?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full shrink-0 ${locked ? "grayscale opacity-60" : ""}`}>{ART[art]}</svg>
  );
}
