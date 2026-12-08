"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export interface CardData {
  name: string;
  badges: number;
  badgeTotal: number;
  score: number;
  missions: number;
  missionTotal: number;
  bestWpm: number;
  certified: boolean;
}

function draw(canvas: HTMLCanvasElement, d: CardData) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const W = 1200;
  const H = 630;
  canvas.width = W;
  canvas.height = H;
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, "#0a0b10");
  g.addColorStop(1, "#15131a");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#d6b068";
  ctx.lineWidth = 3;
  ctx.strokeRect(28, 28, W - 56, H - 56);
  ctx.strokeStyle = "rgba(214,176,104,0.25)";
  ctx.lineWidth = 1;
  ctx.strokeRect(40, 40, W - 80, H - 80);

  ctx.fillStyle = "#d6b068";
  ctx.font = "600 22px ui-monospace, Menlo, monospace";
  ctx.fillText("FORENSYRA  ·  PLAYGROUND", 80, 100);
  ctx.fillStyle = "#f2efe6";
  ctx.font = "600 64px Georgia, 'Playfair Display', serif";
  ctx.fillText(d.certified ? "Case 001 Cracked" : "DFIR Field Report", 80, 190);
  ctx.fillStyle = "#b8b3a4";
  ctx.font = "30px Georgia, serif";
  ctx.fillText(d.name ? `Investigator ${d.name}` : "Investigator", 80, 245);

  const stats: Array<[string, string]> = [
    ["SCORE", String(d.score)],
    ["MISSIONS", `${d.missions}/${d.missionTotal}`],
    ["BADGES", `${d.badges}/${d.badgeTotal}`],
    ["BEST WPM", String(d.bestWpm)],
  ];
  stats.forEach(([label, val], i) => {
    const x = 80 + i * 265;
    ctx.fillStyle = "rgba(214,176,104,0.08)";
    ctx.fillRect(x, 300, 235, 150);
    ctx.fillStyle = "#d6b068";
    ctx.font = "600 18px ui-monospace, Menlo, monospace";
    ctx.fillText(label, x + 20, 340);
    ctx.fillStyle = "#f2efe6";
    ctx.font = "600 56px ui-monospace, Menlo, monospace";
    ctx.fillText(val, x + 20, 410);
  });

  ctx.fillStyle = "#8f8b7e";
  ctx.font = "22px ui-monospace, Menlo, monospace";
  ctx.fillText("Preserve the trace. Prove the story.", 80, 520);
  ctx.fillStyle = "#d6b068";
  ctx.fillText("www.forensyra.in/playground", 80, 560);
  ctx.fillStyle = "#6f6b60";
  ctx.font = "16px ui-monospace, Menlo, monospace";
  ctx.fillText("simulated training evidence", 900, 560);
}

export function ShareModal({ data, onClose }: { data: CardData; onClose: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [note, setNote] = useState("");

  useEffect(() => {
    if (ref.current) draw(ref.current, data);
  }, [data]);

  const text = `I ${data.certified ? "cracked Case 001" : "am working Case 001"} on the Forensyra DFIR playground: score ${data.score}, ${data.missions}/${data.missionTotal} missions, ${data.badges} badges. Try it: https://www.forensyra.in/playground #DFIR #DigitalForensics`;

  const blob = () =>
    new Promise<Blob | null>((resolve) => ref.current?.toBlob((b) => resolve(b), "image/png") ?? resolve(null));

  async function download() {
    const b = await blob();
    if (!b) return;
    const url = URL.createObjectURL(b);
    const a = document.createElement("a");
    a.href = url;
    a.download = "forensyra-case-card.png";
    a.click();
    URL.revokeObjectURL(url);
    setNote("Saved. Attach it to your post.");
  }
  async function share() {
    const b = await blob();
    try {
      if (b && navigator.canShare?.({ files: [new File([b], "forensyra-card.png", { type: "image/png" })] })) {
        await navigator.share({ files: [new File([b], "forensyra-card.png", { type: "image/png" })], text });
        return;
      }
      if (navigator.share) {
        await navigator.share({ text });
        return;
      }
    } catch {
      return;
    }
    await copy();
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setNote("Post text copied.");
    } catch {
      setNote("Copy blocked by the browser. Select the text below.");
    }
  }
  const linkedin = `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(text)}`;

  if (typeof document === "undefined") return null;
  return createPortal(
    <div
      role="dialog"
      aria-label="Share card"
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 p-3"
      onClick={onClose}
    >
      <div
        className="max-h-full w-full max-w-xl overflow-auto rounded-2xl border border-border-gold/60 bg-[#0a0b10] p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <canvas ref={ref} className="w-full rounded-lg border border-border" aria-label="Your share card" />
        <p className="mt-3 select-all font-mono text-[11px] leading-relaxed text-muted">{text}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={download} className="rounded-full border border-accent/70 bg-accent/10 px-4 py-2 font-mono text-[11px] text-accent-2">
            download png
          </button>
          <button type="button" onClick={share} className="rounded-full border border-border px-4 py-2 font-mono text-[11px] text-foreground">
            share
          </button>
          <button type="button" onClick={copy} className="rounded-full border border-border px-4 py-2 font-mono text-[11px] text-foreground">
            copy text
          </button>
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className="rounded-full border border-border px-4 py-2 font-mono text-[11px] text-foreground">
            post on linkedin
          </a>
          <button type="button" onClick={onClose} className="ml-auto rounded-full border border-border px-4 py-2 font-mono text-[11px] text-muted">
            close
          </button>
        </div>
        {note ? <p className="mt-2 font-mono text-[10px] text-success">{note}</p> : null}
      </div>
    </div>,
    document.body,
  );
}
