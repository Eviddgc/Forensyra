"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createEngine } from "./floorwalk/engine";


type Chapter = {
  id: string;
  label: string;
  at: number;
  align: "left" | "right" | "center";
  eyebrow: string;
  title: string;
  body: string;
  tele: string[];
};

const CHAPTERS: Chapter[] = [
  {
    id: "arrival",
    label: "01 ARRIVAL",
    at: 0.02,
    align: "left",
    eyebrow: "A COMMUNITY INITIATIVE OF EVID DGC",
    title: "Where Digital Truth Takes Form.",
    body: "FORENSYRA is a student-led DFIR collective. We learn together, practise on legal mock cases, and build public portfolios.",
    tele: ["SYS · EVIDENCE ROOM A", "CHAIN OF CUSTODY INTACT", "SHA-256 VERIFIED"],
  },
  {
    id: "scene",
    label: "02 THE SCENE",
    at: 0.3,
    align: "left",
    eyebrow: "COLLECT AND PRESERVE",
    title: "The room tells the story.",
    body: "Devices, media and data carry traces of truth. In a controlled environment we collect, preserve and analyse evidence so the facts stay intact.",
    tele: ["EXHIBITS 01-04 SEALED", "TAGS LOGGED", "ROOM A · CONTROLLED"],
  },
  {
    id: "acquisition",
    label: "03 ACQUISITION",
    at: 0.43,
    align: "left",
    eyebrow: "CHAIN OF CUSTODY",
    title: "Every byte, accounted for.",
    body: "Forensically sound acquisition, a verified hash for every segment, and a clear trail from evidence to insight.",
    tele: ["SRC /dev/sdb", "BLK 512 · SHA-256", "STAT ACQUIRING"],
  },
  {
    id: "artefacts",
    label: "04 ARTEFACTS",
    at: 0.55,
    align: "right",
    eyebrow: "ANALYSE AND INVESTIGATE",
    title: "What the deleted files remember.",
    body: "Recovered data tells a bigger story. We analyse artefacts, trace fragments and connect what others overlook.",
    tele: ["INDEX 317,492", "CARVING COMPLETE", "RECONSTRUCTING"],
  },
  {
    id: "timeline",
    label: "05 TIMELINE",
    at: 0.68,
    align: "left",
    eyebrow: "RECONSTRUCT THE SEQUENCE",
    title: "One second at a time.",
    body: "Fragments become facts when time is in order. We rebuild what happened, one moment at a time.",
    tele: ["SEQ 05", "NODE 7A3F9C2D", "SYNC 14:22:21"],
  },
  {
    id: "network",
    label: "06 NETWORK",
    at: 0.79,
    align: "left",
    eyebrow: "WHERE THE DATA WENT",
    title: "Follow the trace.",
    body: "Every connection leaves a record. We map the paths, find the pivots and reveal what others miss.",
    tele: ["TRACE A731 · C9F1 · 0B6E", "PIVOT 2 OF 4", "SYNC 00:14:27"],
  },
  {
    id: "report",
    label: "07 THE REPORT",
    at: 0.9,
    align: "right",
    eyebrow: "DOCUMENT AND REPORT",
    title: "Findings that stand up.",
    body: "Clear, defensible conclusions, documented step by step, so the truth holds where it matters.",
    tele: ["CASE FILE 001", "EVIDENCE CREATES CONTEXT", "LINK STABLE"],
  },
  {
    id: "collective",
    label: "08 THE COLLECTIVE",
    at: 0.985,
    align: "center",
    eyebrow: "THIRTEEN ROLES · ONE CASE AT A TIME",
    title: "Where Digital Truth Takes Form.",
    body: "A community initiative of EVID DGC.",
    tele: ["NODES 13/13", "STATUS ONLINE", "PRESERVE THE TRACE"],
  },
];

const CSS = `
.fw-root{position:relative;background:#05080e;height:820svh}
.fw-stage{position:sticky;top:0;height:100svh;overflow:hidden;isolation:isolate}
.fw-canvas{position:absolute;inset:0;display:block;width:100%;height:100%}
.fw-vignette{position:absolute;inset:0;pointer-events:none;background:radial-gradient(120% 90% at 50% 45%,rgba(5,8,14,0) 40%,rgba(3,5,9,.72) 100%)}
.fw-floor{position:absolute;left:0;right:0;bottom:0;height:52%;pointer-events:none;background:linear-gradient(to top,rgba(4,7,12,.92),rgba(4,7,12,.45) 45%,rgba(4,7,12,0));display:none}
.fw-grain{position:absolute;inset:0;pointer-events:none;opacity:.16;background-image:radial-gradient(rgba(255,255,255,.09) 1px,transparent 1px);background-size:3px 3px;mix-blend-mode:overlay}
.fw-panel{position:absolute;top:50%;transform:translateY(-50%);width:min(30rem,44vw);opacity:0;transition:opacity .55s ease, transform .55s ease;pointer-events:none}
.fw-panel.is-on{opacity:1;pointer-events:auto}
.fw-panel--left{left:clamp(1.5rem,6vw,7rem)}
.fw-panel--right{right:clamp(1.5rem,6vw,7rem)}
.fw-panel--center{left:50%;transform:translate(-50%,-50%);width:min(44rem,86vw);text-align:center}
.fw-card{background:linear-gradient(160deg,rgba(14,19,29,.72),rgba(8,12,19,.78));border:1px solid rgba(214,176,104,.28);border-radius:2px;padding:1.6rem 1.7rem;backdrop-filter:blur(14px);box-shadow:0 30px 80px -40px rgba(0,0,0,.9)}
.fw-eyebrow{font-family:var(--font-plex-mono),monospace;font-size:.66rem;letter-spacing:.28em;color:#d6b068;text-transform:uppercase}
.fw-title{font-family:var(--font-playfair),Georgia,serif;font-size:clamp(1.8rem,3.4vw,3.1rem);line-height:1.04;color:#f3efe6;margin:.85rem 0 0}
.fw-body{margin-top:.9rem;font-size:.93rem;line-height:1.75;color:rgba(243,239,230,.72)}
.fw-actions{display:flex;gap:.7rem;margin-top:1.4rem;flex-wrap:wrap}
.fw-btn{display:inline-flex;align-items:center;justify-content:center;padding:.8rem 1.4rem;border-radius:2px;font-size:.83rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase;transition:transform .2s ease,box-shadow .2s ease,background .2s}
.fw-btn--gold{background:#d6b068;color:#080d15}
.fw-btn--gold:hover{transform:translateY(-2px);box-shadow:0 14px 30px -14px rgba(214,176,104,.8)}
.fw-btn--ghost{border:1px solid rgba(214,176,104,.45);color:#f3efe6}
.fw-btn--ghost:hover{border-color:#d6b068;background:rgba(214,176,104,.1)}
.fw-rail{position:absolute;left:clamp(.8rem,2.4vw,2rem);top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:.85rem;z-index:3}
.fw-dot{width:26px;height:10px;display:flex;align-items:center;background:none;border:0;cursor:pointer;padding:0}
.fw-dot span{display:block;width:6px;height:6px;border-radius:50%;background:rgba(214,176,104,.35);transition:all .3s ease}
.fw-dot.is-on span{width:9px;height:9px;background:#d6b068;box-shadow:0 0 12px rgba(214,176,104,.9)}
.fw-dot-label{position:absolute;left:34px;font-family:var(--font-plex-mono),monospace;font-size:.58rem;letter-spacing:.18em;color:#d6b068;opacity:0;transform:translateX(-6px);transition:all .3s;white-space:nowrap;pointer-events:none}
.fw-dot:hover .fw-dot-label{opacity:1;transform:none}
.fw-hint{position:absolute;right:clamp(.7rem,2vw,1.6rem);top:50%;transform:translateY(-50%) rotate(180deg);writing-mode:vertical-rl;font-family:var(--font-plex-mono),monospace;font-size:.6rem;letter-spacing:.34em;color:rgba(243,239,230,.5);z-index:3}
.fw-tele{position:absolute;left:clamp(1rem,2.4vw,2rem);bottom:clamp(1rem,2.4vw,1.8rem);font-family:var(--font-plex-mono),monospace;font-size:.6rem;letter-spacing:.16em;color:rgba(214,176,104,.8);line-height:1.9;z-index:3}
.fw-sound{position:absolute;right:clamp(1rem,2.4vw,2rem);bottom:clamp(1rem,2.4vw,1.8rem);z-index:4;display:inline-flex;align-items:center;gap:.5rem;background:rgba(8,12,19,.6);border:1px solid rgba(214,176,104,.35);color:#d6b068;font-family:var(--font-plex-mono),monospace;font-size:.6rem;letter-spacing:.2em;padding:.5rem .8rem;cursor:pointer;text-transform:uppercase}
.fw-sound:hover{border-color:#d6b068}
.fw-bars{display:inline-flex;gap:2px;align-items:flex-end;height:9px}
.fw-bars i{display:block;width:2px;background:#d6b068;height:3px}
.fw-sound.is-on .fw-bars i{animation:fwbar .9s ease-in-out infinite alternate}
.fw-sound.is-on .fw-bars i:nth-child(2){animation-delay:.15s}
.fw-sound.is-on .fw-bars i:nth-child(3){animation-delay:.3s}
.fw-sound.is-on .fw-bars i:nth-child(4){animation-delay:.45s}
@keyframes fwbar{from{height:2px}to{height:9px}}
.fw-cursor{position:fixed;left:0;top:0;width:12px;height:12px;border:1px solid #d6b068;border-radius:50%;pointer-events:none;z-index:60;transform:translate(-50%,-50%);transition:width .3s,height .3s,background .3s;mix-blend-mode:difference}
.fw-cursor.is-hot{width:44px;height:44px;background:rgba(214,176,104,.12)}
@media (max-width:820px){
  .fw-root{height:700svh}
  .fw-stage{padding-bottom:env(safe-area-inset-bottom)}
  .fw-panel{width:calc(100% - 2rem);left:1rem;right:1rem;top:auto;bottom:calc(1rem + env(safe-area-inset-bottom));transform:none}
  .fw-panel--center{left:1rem;right:1rem;transform:none;width:auto;text-align:left}
  .fw-rail,.fw-hint,.fw-cursor{display:none}
  .fw-card{padding:1.1rem 1.15rem;background:linear-gradient(160deg,rgba(10,15,23,.9),rgba(6,9,15,.94));border-color:rgba(214,176,104,.34)}
  .fw-eyebrow{font-size:.6rem;letter-spacing:.24em}
  .fw-title{font-size:clamp(1.55rem,7.4vw,2rem);margin-top:.6rem}
  .fw-body{font-size:.92rem;line-height:1.6;margin-top:.65rem}
  .fw-actions{margin-top:1rem;gap:.55rem}
  .fw-btn{padding:.72rem 1.05rem;font-size:.78rem}
  .fw-tele{display:none}
  .fw-sound{right:1rem;bottom:auto;top:calc(0.75rem + env(safe-area-inset-top))}
  .fw-vignette{background:radial-gradient(140% 80% at 50% 30%,rgba(5,8,14,0) 34%,rgba(3,5,9,.82) 100%)}
  .fw-floor{display:block}
}
@media (prefers-reduced-motion:reduce){.fw-panel{transition:none}}
`;

export function FloorWalk() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const panelRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [active, setActive] = useState(0);
  const [sound, setSound] = useState(false);
  const soundRef = useRef<{ ctx: AudioContext; gain: GainNode } | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    document.documentElement.classList.add("fw-on");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Desktop gets the three.js walk; phones and low-power devices keep the
    // lighter canvas engine.
    type AnyEngine = {
      render: (p: number, t: number, ptr?: { x: number; y: number } | null) => void;
      resize: (w: number, h: number) => void;
      dispose?: () => void;
    };
    let engine: AnyEngine | null = null;
    let cancelled = false;
    const fallback = () => {
      if (!engine && !cancelled) engine = createEngine(canvas) as AnyEngine;
    };

    let progress = 0;
    let target = 0;
    let raf = 0;
    let lastActive = -1;

    const resize = () => engine?.resize(window.innerWidth, window.innerHeight);
    resize();
    window.addEventListener("resize", resize);

    const measure = () => {
      const max = root.offsetHeight - window.innerHeight;
      target = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });

    const onPointer = (e: PointerEvent) => {
      pointerRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
      const cursor = document.querySelector<HTMLElement>(".fw-cursor");
      if (cursor) {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
        const hot = (e.target as HTMLElement)?.closest("a,button");
        cursor.classList.toggle("is-hot", Boolean(hot));
      }
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const loop = (now: number) => {
      const t = now / 1000;
      progress += (target - progress) * (reduced ? 1 : 0.08);
      engine?.render(progress, t, pointerRef.current);
      // Hand the walk over to the sections below: the last frames fade the
      // canvas into the page background instead of cutting to it.
      const handover = progress > 0.965 ? 1 - Math.min(1, (progress - 0.965) / 0.035) : 1;
      canvas.style.opacity = String(handover);

      let next = 0;
      for (let i = 0; i < CHAPTERS.length; i += 1) {
        const d = Math.abs(progress - CHAPTERS[i].at);
        if (d < 0.1) next = i;
      }
      if (next !== lastActive) {
        lastActive = next;
        setActive(next);
        panelRefs.current.forEach((el, i) => el?.classList.toggle("is-on", i === next));
      }
      raf = requestAnimationFrame(loop);
    };
    if (typeof window !== "undefined") {
      import("./floorwalk/engine3d")
        .then((m) => {
          if (cancelled) return;
          if (!m.supportsWalk3d()) {
            fallback();
            return;
          }
          try {
            engine = m.createEngine3d(canvas) as AnyEngine;
            resize();
          } catch {
            fallback();
          }
        })
        .catch(fallback);
    }
    raf = requestAnimationFrame(loop);

    return () => {
      cancelled = true;
      engine?.dispose?.();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.classList.remove("fw-on");
      soundRef.current?.ctx.close();
    };
  }, []);

  const jump = (at: number) => {
    const root = rootRef.current;
    if (!root) return;
    const max = root.offsetHeight - window.innerHeight;
    window.scrollTo({ top: at * max, behavior: "smooth" });
  };

  const toggleSound = () => {
    if (soundRef.current) {
      soundRef.current.ctx.close();
      soundRef.current = null;
      setSound(false);
      return;
    }
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i += 1) {
      last = (last + Math.random() * 2 - 1) * 0.02;
      data[i] = last;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 420;
    const gain = ctx.createGain();
    gain.gain.value = 0.5;
    noise.connect(filter).connect(gain).connect(ctx.destination);
    noise.start();
    soundRef.current = { ctx, gain };
    setSound(true);
  };

  return (
    <div className="fw-root" ref={rootRef}>
      <style>{CSS}</style>
      <div className="fw-stage">
        <canvas className="fw-canvas" ref={canvasRef} aria-hidden="true" />
        <div className="fw-vignette" aria-hidden="true" />
        <div className="fw-grain" aria-hidden="true" />
        <div className="fw-floor" aria-hidden="true" />

        {CHAPTERS.map((c, i) => (
          <div
            key={c.id}
            ref={(el) => {
              panelRefs.current[i] = el;
            }}
            className={`fw-panel fw-panel--${c.align}${i === 0 ? " is-on" : ""}`}
          >
            <div className={i === 0 ? "" : "fw-card"}>
              <p className="fw-eyebrow">{c.eyebrow}</p>
              {i === 0 ? <h1 className="fw-title">{c.title}</h1> : <h2 className="fw-title">{c.title}</h2>}
              <p className="fw-body">{c.body}</p>
              {i === 0 ? (
                <div className="fw-actions">
                  <Link className="fw-btn fw-btn--gold" href="/mentors">
                    Meet our Mentors
                  </Link>
                  <Link className="fw-btn fw-btn--ghost" href="/team">
                    Team members
                  </Link>
                </div>
              ) : null}
              {i === CHAPTERS.length - 1 ? (
                <div className="fw-actions" style={{ justifyContent: "center" }}>
                  <Link className="fw-btn fw-btn--gold" href="/team">
                    Meet the team
                  </Link>
                  <Link className="fw-btn fw-btn--ghost" href="/projects">
                    Explore the case board
                  </Link>
                </div>
              ) : null}
            </div>
          </div>
        ))}

        <div className="fw-rail" role="tablist" aria-label="Chapters">
          {CHAPTERS.map((c, i) => (
            <button
              key={c.id}
              type="button"
              className={`fw-dot${i === active ? " is-on" : ""}`}
              onClick={() => jump(c.at)}
              aria-label={c.label}
            >
              <span />
              <em className="fw-dot-label">{c.label}</em>
            </button>
          ))}
        </div>

        <div className="fw-hint" aria-hidden="true">
          SCROLL TO WALK THE CASE
        </div>

        <div className="fw-tele" aria-hidden="true">
          {CHAPTERS[active].tele.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>

        <button
          type="button"
          className={`fw-sound${sound ? " is-on" : ""}`}
          onClick={toggleSound}
          aria-pressed={sound}
        >
          <span className="fw-bars" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          Sound {sound ? "on" : "off"}
        </button>

        <div className="fw-cursor" aria-hidden="true" />
      </div>
    </div>
  );
}
