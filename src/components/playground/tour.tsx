"use client";

import { useState } from "react";

const STEPS = [
  { title: "Welcome, investigator", body: "This is a simulated forensic lab. Nothing here touches a real system. Type a command and press Enter. On a phone, use the key bar under the input." },
  { title: "Look around", body: "ls, cd and cat open files. Tab completes names. hash, base64, hex, epoch, rot13 and more run in your browser as real tools." },
  { title: "How a mission works", body: "Type missions, then mission m1. Each mission has 4 chained stages. Every answer is a clue that unseals the next file, so you follow the trail, not a list of questions." },
  { title: "What you earn", body: "Points for each stage, more on harder levels. A mission badge when all 4 stages fall, a rank badge when a whole level is done, and a title for each case. Hints exist but cost 25 points." },
  { title: "Badges to chase", body: "Night Owl · Drive Whisperer · Beacon Breaker · Ghost Hunter · Unseen · Grandmaster ✦✦✦✦✦ · Glass Harp ♛. Run badges any time to see your progress, like 2/4." },
  { title: "Finish and share", body: "Crack all ten missions and the final case Glass Harp to unlock your certificate. Run certificate, then share to post your digital badge card. Your resume code saves progress across devices." },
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
