import * as THREE from "three";

/** Palette mirrors the site tokens in globals.css. */
export const GOLD = 0xd6b068;
export const GOLD_LIGHT = 0xecd49b;
export const NAVY = 0x080d15;
export const IVORY = 0xf3efe6;

/* ------------------------------------------------------------------ */
/* Procedural textures — everything is drawn at runtime, no assets.    */
/* ------------------------------------------------------------------ */

function surface(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d") as CanvasRenderingContext2D;
  return { c, ctx };
}

function texture(c: HTMLCanvasElement, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function rng(seed: number) {
  let s = seed * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

const HEX = "0123456789ABCDEF";
function hex(rnd: () => number, len = 6) {
  let out = "";
  for (let i = 0; i < len; i += 1) out += HEX[Math.floor(rnd() * 16)];
  return out;
}

/** Gold circuit traces etched on a dark plate. Used on floors and walls. */
export function traceTexture(seed = 3, density = 24) {
  const { c, ctx } = surface(1024, 1024);
  const rnd = rng(seed);
  ctx.fillStyle = "#05080e";
  ctx.fillRect(0, 0, 1024, 1024);
  ctx.lineCap = "round";
  for (let i = 0; i < density; i += 1) {
    let x = Math.floor(rnd() * 1024);
    let y = Math.floor(rnd() * 1024);
    ctx.beginPath();
    ctx.moveTo(x, y);
    const segs = 4 + Math.floor(rnd() * 6);
    for (let k = 0; k < segs; k += 1) {
      const horizontal = rnd() > 0.5;
      const len = 60 + rnd() * 230;
      x += horizontal ? (rnd() > 0.5 ? len : -len) : 0;
      y += horizontal ? 0 : rnd() > 0.5 ? len : -len;
      ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `rgba(214,176,104,${(0.08 + rnd() * 0.3).toFixed(2)})`;
    ctx.lineWidth = 0.8 + rnd() * 2.2;
    ctx.stroke();
    ctx.fillStyle = "rgba(236,212,155,0.5)";
    ctx.beginPath();
    ctx.arc(x, y, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.font = "500 13px ui-monospace, monospace";
  for (let i = 0; i < 26; i += 1) {
    ctx.fillStyle = `rgba(214,176,104,${(0.12 + rnd() * 0.22).toFixed(2)})`;
    ctx.fillText(`0x${hex(rnd, 8)}`, rnd() * 900, 30 + rnd() * 960);
  }
  const t = texture(c);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  return t;
}

/** Dense board pattern for the network wall. */
export function circuitTexture() {
  const { c, ctx } = surface(1024, 512);
  const rnd = rng(11);
  ctx.fillStyle = "#04060b";
  ctx.fillRect(0, 0, 1024, 512);
  ctx.lineCap = "square";
  for (let i = 0; i < 70; i += 1) {
    let x = Math.floor(rnd() * 1024);
    let y = Math.floor(rnd() * 512);
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let k = 0; k < 5; k += 1) {
      if (rnd() > 0.45) x += rnd() > 0.5 ? 120 : -120;
      else y += rnd() > 0.5 ? 60 : -60;
      ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `rgba(214,176,104,${(0.16 + rnd() * 0.5).toFixed(2)})`;
    ctx.lineWidth = 1 + rnd() * 2.4;
    ctx.stroke();
  }
  ctx.font = "500 15px ui-monospace, monospace";
  for (let i = 0; i < 40; i += 1) {
    ctx.fillStyle = "rgba(236,212,155,0.55)";
    ctx.fillText(hex(rnd, 4), rnd() * 960, 24 + rnd() * 470);
  }
  return texture(c);
}

/** Column of SHA-256 characters streaming out of a drive. */
export function hashTexture() {
  const { c, ctx } = surface(256, 1024);
  const rnd = rng(7);
  ctx.clearRect(0, 0, 256, 1024);
  ctx.font = "500 20px ui-monospace, monospace";
  for (let y = 26; y < 1024; y += 26) {
    ctx.fillStyle = `rgba(236,212,155,${(0.35 + rnd() * 0.6).toFixed(2)})`;
    ctx.fillText(hex(rnd, 8), 10, y);
  }
  const t = texture(c);
  t.wrapT = THREE.RepeatWrapping;
  return t;
}

/** A single timestamp plate for the timeline corridor. */
export function plateTexture(label: string) {
  const { c, ctx } = surface(512, 96);
  ctx.fillStyle = "#0a0f18";
  ctx.fillRect(0, 0, 512, 96);
  ctx.strokeStyle = "rgba(214,176,104,0.55)";
  ctx.lineWidth = 2;
  ctx.strokeRect(3, 3, 506, 90);
  ctx.fillStyle = "#f3efe6";
  ctx.font = "500 34px ui-monospace, monospace";
  ctx.fillText(label, 22, 62);
  return texture(c);
}

/** The hash ledger panel beside the imaging bench. */
export function ledgerTexture() {
  const { c, ctx } = surface(512, 640);
  const rnd = rng(21);
  ctx.clearRect(0, 0, 512, 640);
  ctx.fillStyle = "rgba(10,15,24,0.92)";
  ctx.fillRect(0, 0, 512, 640);
  ctx.strokeStyle = "rgba(214,176,104,0.5)";
  ctx.lineWidth = 3;
  ctx.strokeRect(2, 2, 508, 636);
  ctx.fillStyle = "#d6b068";
  ctx.font = "600 22px ui-monospace, monospace";
  ctx.fillText("HASH LEDGER", 24, 44);
  ctx.font = "500 17px ui-monospace, monospace";
  ctx.fillStyle = "rgba(243,239,230,0.55)";
  ctx.fillText("SEG", 24, 82);
  ctx.fillText("SHA-256", 96, 82);
  ctx.fillText("OK", 452, 82);
  for (let i = 0; i < 14; i += 1) {
    const y = 116 + i * 36;
    ctx.fillStyle = "rgba(243,239,230,0.82)";
    ctx.fillText(String(i + 1).padStart(4, "0"), 24, y);
    ctx.fillStyle = "rgba(214,176,104,0.9)";
    ctx.fillText(hex(rnd, 12), 96, y);
    ctx.fillStyle = "rgba(236,212,155,0.95)";
    ctx.fillText("\u2713", 456, y);
  }
  return texture(c);
}

/** A page on the case board. */
export function docTexture(title: string, kind: "text" | "chart" | "grid") {
  const { c, ctx } = surface(512, 360);
  const rnd = rng(title.length * 13 + 5);
  ctx.fillStyle = "rgba(9,13,20,0.94)";
  ctx.fillRect(0, 0, 512, 360);
  ctx.strokeStyle = "rgba(214,176,104,0.45)";
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, 510, 358);
  ctx.fillStyle = "#d6b068";
  ctx.font = "600 20px ui-monospace, monospace";
  ctx.fillText(title, 22, 38);
  if (kind === "text") {
    for (let i = 0; i < 11; i += 1) {
      ctx.fillStyle = "rgba(243,239,230,0.42)";
      ctx.fillRect(22, 66 + i * 22, 120 + rnd() * 340, 7);
    }
  } else if (kind === "chart") {
    for (let i = 0; i < 8; i += 1) {
      const h = 40 + rnd() * 190;
      ctx.fillStyle = "rgba(214,176,104,0.72)";
      ctx.fillRect(30 + i * 58, 320 - h, 30, h);
    }
  } else {
    for (let i = 0; i < 6; i += 1) {
      for (let j = 0; j < 4; j += 1) {
        ctx.fillStyle = `rgba(214,176,104,${(0.1 + rnd() * 0.3).toFixed(2)})`;
        ctx.fillRect(26 + i * 78, 70 + j * 68, 62, 54);
      }
    }
  }
  return texture(c);
}

/** Evidence tag: exhibit number plus hash. */
export function tagTexture(id: string, hash: string) {
  const { c, ctx } = surface(320, 160);
  ctx.fillStyle = "rgba(8,12,19,0.96)";
  ctx.fillRect(0, 0, 320, 160);
  ctx.strokeStyle = "rgba(214,176,104,0.6)";
  ctx.lineWidth = 3;
  ctx.strokeRect(2, 2, 316, 156);
  ctx.fillStyle = "#d6b068";
  ctx.font = "700 46px ui-monospace, monospace";
  ctx.fillText(id, 20, 58);
  ctx.fillStyle = "rgba(243,239,230,0.6)";
  ctx.font = "500 16px ui-monospace, monospace";
  ctx.fillText("SHA256", 20, 92);
  ctx.fillStyle = "rgba(236,212,155,0.95)";
  ctx.font = "500 17px ui-monospace, monospace";
  ctx.fillText(hash.slice(0, 18), 20, 118);
  ctx.fillText(hash.slice(18, 36), 20, 140);
  return texture(c);
}

/** Soft radial dot used for particles and glows. */
export function glowTexture() {
  const { c, ctx } = surface(128, 128);
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,240,205,1)");
  g.addColorStop(0.25, "rgba(236,212,155,0.72)");
  g.addColorStop(1, "rgba(214,176,104,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return texture(c);
}

/** Vertical gold gradient for the central light column. */
export function columnTexture() {
  const { c, ctx } = surface(64, 512);
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, "rgba(214,176,104,0)");
  g.addColorStop(0.45, "rgba(236,212,155,0.55)");
  g.addColorStop(0.62, "rgba(255,246,222,0.9)");
  g.addColorStop(0.8, "rgba(214,176,104,0.35)");
  g.addColorStop(1, "rgba(214,176,104,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 512);
  return texture(c);
}
