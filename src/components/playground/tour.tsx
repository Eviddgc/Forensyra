"use client";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";

interface TourStep {
  target: string;
  title: string;
  body: string;
  badge?: boolean;
}

const STEPS: TourStep[] = [
  { target: "window", title: "Welcome, investigator", body: "This is a simulated forensic lab. Nothing here touches a real system. Take 30 seconds to learn how to play." },
  { target: "input", title: "Type your commands here", body: "ls, cd and cat open files. Press Enter to run. Tab completes names, and the up arrow brings back your last command." },
  { target: "keys", title: "Phone shortcuts", body: "Tab, arrows and the symbols you need are on this bar, so you never hunt for them on a small keyboard." },
  { target: "chips", title: "One tap commands", body: "Not sure what to type? Tap any of these to run it. help lists everything, tour replays this guide." },
  { target: "chip-missions", title: "Start a mission", body: "Tap missions, then type mission m1. Each mission has 4 chained stages. Every answer is a clue that unseals the next file." },
  { target: "badges", title: "What you earn", body: "Points for every stage, a badge for each mission, a rank for each level and a title per case. Hints cost 25 points. Your progress shows here, like 4/26." },
  { target: "chip-share", title: "Finish and share", body: "Crack all ten missions and the final case, Glass Harp, then run certificate and share to post your digital badge card." },
  { target: "input", title: "Pick up anywhere", body: "You get a short resume code with your name. Type resume <code> on any device and continue from the exact stage you left. Good luck." },
];

interface Box { top: number; left: number; width: number; height: number }

function findTarget(name: string): HTMLElement | null {
  const nodes = Array.from(document.querySelectorAll<HTMLElement>(`[data-tour="${name}"]`));
  return nodes.find((n) => n.getBoundingClientRect().width > 0 && n.getBoundingClientRect().height > 0) ?? null;
}

export function Tour({ onClose }: { onClose: () => void }) {
  const [i, setI] = useState(0);
  const [box, setBox] = useState<Box | null>(null);
  const [vw, setVw] = useState(0);
  const [vh, setVh] = useState(0);

  // skip steps whose element is hidden on this screen (e.g. the phone key bar on desktop)
  const stepAvailable = useCallback((idx: number) => Boolean(findTarget(STEPS[idx].target)), []);
  const move = useCallback(
    (dir: 1 | -1) => {
      let next = i + dir;
      while (next >= 0 && next < STEPS.length && !stepAvailable(next)) next += dir;
      if (next < 0) return;
      if (next >= STEPS.length) {
        onClose();
        return;
      }
      setI(next);
    },
    [i, onClose, stepAvailable],
  );

  const measure = useCallback(() => {
    const el = findTarget(STEPS[i].target);
    setVw(window.innerWidth);
    setVh(window.innerHeight);
    if (!el) {
      setBox(null);
      return;
    }
    const r = el.getBoundingClientRect();
    setBox({ top: r.top, left: r.left, width: r.width, height: r.height });
  }, [i]);

  useLayoutEffect(() => {
    const el = findTarget(STEPS[i].target);
    if (el) {
      const r = el.getBoundingClientRect();
      const inView = r.top >= 80 && r.bottom <= window.innerHeight - 200;
      if (!inView) el.scrollIntoView({ block: "center", behavior: "smooth" });
    }
    const raf = window.requestAnimationFrame(measure);
    const timer = window.setInterval(measure, 120);
    window.addEventListener("resize", measure);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearInterval(timer);
      window.removeEventListener("resize", measure);
    };
  }, [i, measure]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" || e.key === "Enter") move(1);
      if (e.key === "ArrowLeft") move(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [move, onClose]);

  if (typeof document === "undefined") return null;

  const step = STEPS[i];
  const avail = STEPS.map((_, idx) => idx === i || stepAvailable(idx));
  const total = avail.filter(Boolean).length;
  const shown = avail.slice(0, i + 1).filter(Boolean).length;
  const last = avail.lastIndexOf(true) === i;
  const pad = 6;
  const cardW = Math.min(330, Math.max(vw - 24, 240));
  let cardTop = 80;
  let cardLeft = Math.max(12, (vw - cardW) / 2);
  let arrowLeft = cardW / 2;
  let arrowOnTop = false;
  if (box) {
    const spaceBelow = vh - (box.top + box.height);
    const placeBelow = spaceBelow > 230 || spaceBelow > box.top;
    cardTop = placeBelow ? box.top + box.height + pad + 14 : Math.max(12, box.top - pad - 14 - 214);
    arrowOnTop = placeBelow;
    const center = box.left + box.width / 2;
    cardLeft = Math.min(Math.max(12, center - cardW / 2), Math.max(12, vw - cardW - 12));
    arrowLeft = Math.min(Math.max(20, center - cardLeft), cardW - 20);
    if (cardTop + 214 > vh - 8) cardTop = Math.max(12, vh - 214 - 8);
  }

  return createPortal(
    <div className="fixed inset-0 z-[150]" role="dialog" aria-label="Playground tour">
      {box ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed rounded-xl border-2 border-accent transition-all duration-300 ease-out"
          style={{
            top: box.top - pad,
            left: box.left - pad,
            width: box.width + pad * 2,
            height: box.height + pad * 2,
            boxShadow: "0 0 0 9999px rgba(4,5,9,0.72), 0 0 24px 2px rgba(214,176,104,0.55)",
          }}
        />
      ) : (
        <div aria-hidden="true" className="fixed inset-0 bg-[#040509]/70" />
      )}
      <div
        className="fixed rounded-xl border border-accent/60 bg-[#0d0e14] p-4 shadow-xl shadow-black/70 transition-all duration-300 ease-out"
        style={{ top: cardTop, left: cardLeft, width: cardW }}
      >
        {box ? (
          <span
            aria-hidden="true"
            className="absolute h-3 w-3 rotate-45 border-accent/60 bg-[#0d0e14]"
            style={{
              left: arrowLeft - 6,
              [arrowOnTop ? "top" : "bottom"]: -7,
              borderWidth: arrowOnTop ? "1px 0 0 1px" : "0 1px 1px 0",
            }}
          />
        ) : null}
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
          tour {shown}/{total}
        </p>
        <p className="mt-1 font-serif text-lg text-foreground">{step.title}</p>
        <p className="mt-1 font-mono text-[11.5px] leading-relaxed text-muted">{step.body}</p>
        <div className="mt-3 flex items-center gap-2">
          <button type="button" onClick={onClose} className="rounded-full border border-border px-3 py-1.5 font-mono text-[10px] text-muted hover:text-foreground">
            skip
          </button>
          {i > 0 ? (
            <button type="button" onClick={() => move(-1)} className="rounded-full border border-border px-3 py-1.5 font-mono text-[10px] text-muted hover:text-foreground">
              back
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => (last ? onClose() : move(1))}
            className="ml-auto rounded-full border border-accent/70 bg-accent/10 px-4 py-1.5 font-mono text-[10px] text-accent-2 hover:bg-accent/20"
          >
            {last ? "start investigating" : "next"}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
