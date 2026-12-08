"use client";

import { useState } from "react";

const STEPS = [
  { title: "Welcome to the shell", body: "This is a simulated forensic terminal. Nothing here touches a real system. Type a command and press Enter." },
  { title: "Look around", body: "Try ls, cd cases and cat README.md. Tab completes names. On a phone, use the key bar under the input." },
  { title: "Use the tools", body: "hash, base64, hex, epoch and magic all run in your browser. Real analysis, real output." },
  { title: "Take a mission", body: "missions lists the cases. mission m1 opens one. Answers are checked on the server and are not in the page. Hints cost points." },
  { title: "Finish and share", body: "Close all five, crack the final case, then run certificate and share to get your card." },
];

export function Tour({ onClose }: { onClose: () => void }) {
  const [i, setI] = useState(0);
  const step = STEPS[i];
  const last = i === STEPS.length - 1;
  return (
    <div
      role="dialog"
      aria-label="Playground tour"
      className="absolute inset-x-3 top-3 z-20 rounded-xl border border-accent/50 bg-[#0d0e14]/95 p-4 shadow-xl shadow-black/60 backdrop-blur sm:inset-x-auto sm:right-4 sm:w-80"
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
        tour {i + 1}/{STEPS.length}
      </p>
      <p className="mt-1 font-serif text-lg text-foreground">{step.title}</p>
      <p className="mt-1 font-mono text-[11.5px] leading-relaxed text-muted">{step.body}</p>
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={onClose}
          className="rounded-full border border-border px-3 py-1.5 font-mono text-[10px] text-muted hover:text-foreground"
        >
          skip
        </button>
        <button
          type="button"
          onClick={() => (last ? onClose() : setI(i + 1))}
          className="ml-auto rounded-full border border-accent/70 bg-accent/10 px-4 py-1.5 font-mono text-[10px] text-accent-2 hover:bg-accent/20"
        >
          {last ? "start investigating" : "next"}
        </button>
      </div>
    </div>
  );
}
