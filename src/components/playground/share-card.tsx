"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export interface CardData {
  name: string;
  badges: number;
  badgeTotal: number;
  score: number;
  maxScore: number;
  missions: number;
  missionTotal: number;
  levelsDone: number;
  hints: number;
  bestWpm: number;
  certified: boolean;
  seed: string;
}

type Format = "wide" | "square";

const GOLD = "#d6b068";
const GOLD_LIGHT = "#f1d99a";
const LEVEL_NAMES = ["Easy", "Medium", "Hard", "Expert", "Master"];

function tier(d: CardData): string {
  if (!d.certified) return d.score >= 900 ? "ANALYST IN PROGRESS" : "TRAINEE INVESTIGATOR";
  const pct = d.maxScore ? d.score / d.maxScore : 0;
  if (pct >= 0.95) return "GRAND MASTER";
  if (pct >= 0.8) return "MASTER INVESTIGATOR";
  return "CERTIFIED INVESTIGATOR";
}

async function credentialId(d: CardData): Promise<string> {
  try {
    const bytes = new TextEncoder().encode(`${d.seed}|${d.name}|${d.score}`);
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    const hex = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
    return `FX-${hex.slice(0, 4).toUpperCase()}-${hex.slice(4, 8).toUpperCase()}`;
  } catch {
    return "FX-0000-0000";
  }
}

function hexPath(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = rot + (i * Math.PI) / 3;
    const x = cx + r * Math.cos(a);
    const y = cy + r * Math.sin(a);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function spaced(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, gap: number, align: "left" | "center" = "left") {
  const widths = Array.from(text, (c) => ctx.measureText(c).width + gap);
  const total = widths.reduce((a, b) => a + b, 0) - gap;
  let cx = align === "center" ? x - total / 2 : x;
  Array.from(text).forEach((c, i) => {
    ctx.fillText(c, cx, y);
    cx += widths[i];
  });
}

function fit(ctx: CanvasRenderingContext2D, text: string, family: string, weight: string, start: number, maxW: number): number {
  let size = start;
  while (size > 24) {
    ctx.font = `${weight} ${size}px ${family}`;
    if (ctx.measureText(text).width <= maxW) break;
    size -= 2;
  }
  return size;
}

function seal(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, d: CardData, logo: HTMLImageElement | null, serif: string, mono: string) {
  const glow = ctx.createRadialGradient(cx, cy, r * 0.2, cx, cy, r * 1.9);
  glow.addColorStop(0, "rgba(214,176,104,0.35)");
  glow.addColorStop(1, "rgba(214,176,104,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(cx - r * 2, cy - r * 2, r * 4, r * 4);

  const ring = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  ring.addColorStop(0, GOLD_LIGHT);
  ring.addColorStop(0.5, "#a9843f");
  ring.addColorStop(1, GOLD_LIGHT);
  hexPath(ctx, cx, cy, r);
  ctx.fillStyle = ring;
  ctx.fill();
  hexPath(ctx, cx, cy, r * 0.93);
  ctx.fillStyle = "#0c0d13";
  ctx.fill();
  hexPath(ctx, cx, cy, r * 0.84);
  ctx.strokeStyle = "rgba(214,176,104,0.55)";
  ctx.lineWidth = 2;
  ctx.stroke();
  hexPath(ctx, cx, cy, r * 0.68);
  const inner = ctx.createRadialGradient(cx, cy - r * 0.2, 4, cx, cy, r * 0.7);
  inner.addColorStop(0, "#1c1a22");
  inner.addColorStop(1, "#0a0b10");
  ctx.fillStyle = inner;
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  ctx.stroke();

  // ten mission gems around the ring, one per mission
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 10;
    const gx = cx + r * 0.885 * Math.cos(a);
    const gy = cy + r * 0.885 * Math.sin(a);
    ctx.beginPath();
    ctx.arc(gx, gy, r * 0.032, 0, Math.PI * 2);
    ctx.fillStyle = i < d.missions ? GOLD_LIGHT : "#2a2630";
    ctx.fill();
  }

  if (logo) {
    const s = r * 0.5;
    ctx.save();
    hexPath(ctx, cx, cy - r * 0.2, r * 0.4);
    ctx.clip();
    ctx.drawImage(logo, cx - s / 2, cy - r * 0.2 - s / 2, s, s);
    ctx.restore();
  }
  ctx.fillStyle = GOLD_LIGHT;
  ctx.textAlign = "center";
  ctx.font = `700 ${Math.round(r * 0.15)}px ${mono}`;
  ctx.fillText(d.certified ? "CAN YOU ?" : "FIELD", cx, cy + r * 0.27);
  ctx.fillStyle = "#b8b3a4";
  ctx.font = `600 ${Math.round(r * 0.085)}px ${mono}`;
  ctx.fillText(d.certified ? "CRACKED" : "REPORT", cx, cy + r * 0.41);
  ctx.textAlign = "left";
}

async function draw(canvas: HTMLCanvasElement, d: CardData, format: Format) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const W = 1200;
  const H = format === "wide" ? 630 : 1200;
  canvas.width = W;
  canvas.height = H;
  const cs = getComputedStyle(document.body);
  const serif = `${cs.getPropertyValue("--font-playfair").trim() || "Playfair Display"}, Georgia, serif`;
  const mono = `${cs.getPropertyValue("--font-plex-mono").trim() || "IBM Plex Mono"}, ui-monospace, Menlo, monospace`;
  try {
    await Promise.all([document.fonts.load(`700 48px ${serif}`), document.fonts.load(`600 20px ${mono}`)]);
  } catch {
    /* fall back to system fonts */
  }
  const logo = await new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = "/apple-icon.png";
  });
  const cred = await credentialId(d);

  // background
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#07080c");
  bg.addColorStop(0.55, "#10111a");
  bg.addColorStop(1, "#0b0a10");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  // hex grid texture
  ctx.strokeStyle = "rgba(214,176,104,0.045)";
  ctx.lineWidth = 1;
  const hr = 34;
  for (let row = -1; row < H / (hr * 1.5) + 1; row++) {
    for (let col = -1; col < W / (hr * 1.732) + 1; col++) {
      const x = col * hr * 1.732 + (row % 2 ? hr * 0.866 : 0);
      const y = row * hr * 1.5;
      hexPath(ctx, x, y, hr);
      ctx.stroke();
    }
  }
  // frame
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  ctx.strokeRect(26, 26, W - 52, H - 52);
  ctx.strokeStyle = "rgba(214,176,104,0.28)";
  ctx.lineWidth = 1;
  ctx.strokeRect(40, 40, W - 80, H - 80);
  ctx.fillStyle = GOLD;
  for (const [x, y] of [[26, 26], [W - 26, 26], [26, H - 26], [W - 26, H - 26]]) {
    ctx.fillRect(x - 6, y - 6, 12, 12);
  }

  const wide = format === "wide";
  const left = 80;
  const textW = wide ? 650 : W - 160;
  let y = wide ? 100 : 110;

  ctx.fillStyle = GOLD;
  ctx.font = `600 18px ${mono}`;
  spaced(ctx, "FORENSYRA  ·  DFIR PLAYGROUND", left, y, 3);

  // seal
  if (wide) seal(ctx, 930, 285, 175, d, logo, serif, mono);
  else seal(ctx, W / 2, 360, 200, d, logo, serif, mono);

  y = wide ? 175 : 640;
  ctx.fillStyle = "#8f8b7e";
  ctx.font = `600 16px ${mono}`;
  spaced(ctx, d.certified ? "THIS CERTIFIES THAT" : "FIELD REPORT FOR", left, y, 3);

  const nameText = d.name || "Investigator";
  y += wide ? 76 : 92;
  const size = fit(ctx, nameText, serif, "700", wide ? 76 : 92, textW);
  ctx.font = `700 ${size}px ${serif}`;
  const grad = ctx.createLinearGradient(left, 0, left + Math.min(textW, ctx.measureText(nameText).width), 0);
  grad.addColorStop(0, "#fbf3dc");
  grad.addColorStop(1, GOLD_LIGHT);
  ctx.fillStyle = grad;
  ctx.fillText(nameText, left, y);

  y += wide ? 44 : 54;
  ctx.fillStyle = GOLD;
  ctx.font = `700 ${wide ? 22 : 26}px ${mono}`;
  spaced(ctx, tier(d), left, y, 4);

  y += wide ? 32 : 40;
  ctx.fillStyle = "#b8b3a4";
  ctx.font = `${wide ? 19 : 22}px ${serif}`;
  const line = d.certified
    ? `solved all ${d.missionTotal} forensic missions and the final case`
    : `${d.missions} of ${d.missionTotal} forensic missions solved so far`;
  ctx.fillText(line, left, y);

  // stats
  y += wide ? 34 : 48;
  const tiles: Array<[string, string, boolean]> = [
    ["SCORE", String(d.score), false],
    ["MISSIONS", `${d.missions}/${d.missionTotal}`, false],
    ["BADGES", `${d.badges}/${d.badgeTotal}`, false],
    [d.hints === 0 && d.certified ? "RUN" : "HINTS", d.hints === 0 && d.certified ? "UNAIDED" : String(d.hints), d.hints === 0 && d.certified],
  ];
  const tw = wide ? 148 : 252;
  const gap = wide ? 14 : 16;
  const th = wide ? 96 : 130;
  tiles.forEach(([label, val, hot], i) => {
    const x = left + i * (tw + gap);
    ctx.fillStyle = hot ? "rgba(214,176,104,0.20)" : "rgba(214,176,104,0.08)";
    ctx.fillRect(x, y, tw, th);
    ctx.strokeStyle = hot ? GOLD : "rgba(214,176,104,0.3)";
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, y + 0.5, tw, th);
    ctx.fillStyle = GOLD;
    ctx.font = `600 ${wide ? 13 : 16}px ${mono}`;
    ctx.fillText(label, x + 14, y + (wide ? 28 : 38));
    ctx.fillStyle = "#f6f1e3";
    const vs = fit(ctx, val, mono, "700", wide ? 38 : 52, tw - 24);
    ctx.font = `700 ${vs}px ${mono}`;
    ctx.fillText(val, x + 14, y + (wide ? 74 : 98));
  });

  // level pips
  y += th + (wide ? 34 : 48);
  LEVEL_NAMES.forEach((name, i) => {
    const px = left + i * (wide ? 124 : 214);
    const done = i < d.levelsDone;
    ctx.beginPath();
    ctx.arc(px + 9, y - 6, 9, 0, Math.PI * 2);
    ctx.fillStyle = done ? GOLD : "transparent";
    ctx.fill();
    ctx.strokeStyle = done ? GOLD_LIGHT : "rgba(214,176,104,0.4)";
    ctx.lineWidth = 2;
    ctx.stroke();
    if (done) {
      ctx.strokeStyle = "#0a0b10";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(px + 4.5, y - 6);
      ctx.lineTo(px + 8, y - 2.5);
      ctx.lineTo(px + 14, y - 10);
      ctx.stroke();
    }
    ctx.fillStyle = done ? "#e8e2cf" : "#6f6b60";
    ctx.font = `600 ${wide ? 14 : 17}px ${mono}`;
    ctx.fillText(name.toUpperCase(), px + 26, y);
  });

  // footer
  const fy = H - 78;
  ctx.fillStyle = "rgba(214,176,104,0.3)";
  ctx.fillRect(left, fy - 28, W - 160, 1);
  ctx.fillStyle = "#8f8b7e";
  ctx.font = `500 15px ${mono}`;
  const date = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  ctx.fillText(`ISSUED ${date.toUpperCase()}   ·   CREDENTIAL ${cred}`, left, fy);
  ctx.fillStyle = GOLD;
  ctx.font = `600 17px ${mono}`;
  ctx.textAlign = "right";
  ctx.fillText("www.forensyra.in/playground", W - left, fy);
  ctx.textAlign = "left";
  ctx.fillStyle = "#5f5b52";
  ctx.font = `13px ${mono}`;
  ctx.fillText("Simulated training case. Preserve the trace. Prove the story.", left, fy + 26);
}

export function ShareModal({ data, onClose }: { data: CardData; onClose: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [note, setNote] = useState("");
  const [format, setFormat] = useState<Format>("wide");

  useEffect(() => {
    if (ref.current) void draw(ref.current, data, format);
  }, [data, format]);

  const done = data.certified;
  const text = [
    done
      ? "Most people read about digital forensics. I just cracked a case. \u{1F50D}"
      : "Most people read about digital forensics. I am working a case right now. \u{1F50D}",
    "",
    done
      ? `I finished the Forensyra "Can you ?" case and its final case, "Glass Harp": ${data.missions}/${data.missionTotal} DFIR missions across 5 levels, from log triage to memory forensics, registry artifacts, cloud audit trails and steganography.`
      : `I am working through the Forensyra "Can you ?" case: ${data.missions}/${data.missionTotal} DFIR missions so far across 5 levels, from log triage to memory forensics and steganography.`,
    "",
    `\u{1F3C6} Rank: ${tier(data)}`,
    `\u{1F4CA} Score: ${data.score}/${data.maxScore}`,
    `\u{1F396}\uFE0F Badges: ${data.badges}`,
    `\u{1F4A1} Hints used: ${data.hints}`,
    "",
    "Every answer is checked on the server, so there is no guessing and no shortcuts. You have to read the evidence and prove the story.",
    "",
    "Think you can beat my score? Try it free, it runs right in your browser:",
    "https://www.forensyra.in/playground",
    "",
    "#DFIR #DigitalForensics #CyberSecurity #IncidentResponse #Forensyra",
  ].join("\n");

  const blob = () =>
    new Promise<Blob | null>((resolve) => ref.current?.toBlob((b) => resolve(b), "image/png") ?? resolve(null));

  async function download(quiet = false) {
    const b = await blob();
    if (!b) return;
    const url = URL.createObjectURL(b);
    const a = document.createElement("a");
    a.href = url;
    a.download = `forensyra-card-${format}.png`;
    a.click();
    URL.revokeObjectURL(url);
    if (!quiet) setNote("Saved. Attach it to your post.");
  }
  async function share() {
    const b = await blob();
    const file = b ? new File([b], "forensyra-case-001.png", { type: "image/png" }) : null;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* clipboard may be blocked */
    }
    try {
      if (file && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text });
        setNote("Pick LinkedIn. Image is attached. If the text is empty, paste it (already copied).");
        return;
      }
    } catch {
      return;
    }
    await download(true);
    window.open("https://www.linkedin.com/feed/?shareActive=true", "_blank", "noopener,noreferrer");
    setNote("Image saved and post text copied. In LinkedIn: paste the text, tap the photo icon, pick the saved image.");
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setNote("Post text copied.");
    } catch {
      setNote("Copy blocked by the browser. Select the text below.");
    }
  }

  if (typeof document === "undefined") return null;
  return createPortal(
    <div
      role="dialog"
      aria-label="Share card"
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 p-3"
      onClick={onClose}
    >
      <div
        className="max-h-full w-full max-w-2xl overflow-auto rounded-2xl border border-border-gold/60 bg-[#0a0b10] p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex gap-2 font-mono text-[11px]">
          {(["wide", "square"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFormat(f)}
              className={`rounded-full border px-3 py-1.5 ${format === f ? "border-accent/70 bg-accent/10 text-accent-2" : "border-border text-muted"}`}
            >
              {f === "wide" ? "LinkedIn 1200x630" : "Square 1200x1200"}
            </button>
          ))}
        </div>
        <canvas ref={ref} className="w-full rounded-lg border border-border" aria-label="Your share card" />
        <p className="mt-3 max-h-40 select-all overflow-auto whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-muted">{text}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={share} className="rounded-full border border-accent bg-accent/20 px-4 py-2 font-mono text-[11px] font-semibold text-accent-2">
            share on linkedin (image + post)
          </button>
          <button type="button" onClick={() => void download()} className="rounded-full border border-border px-4 py-2 font-mono text-[11px] text-foreground">
            download png
          </button>
          <button type="button" onClick={copy} className="rounded-full border border-border px-4 py-2 font-mono text-[11px] text-foreground">
            copy text
          </button>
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
