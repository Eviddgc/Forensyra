"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Lock, LockOpen, Volume2, VolumeX, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { isMuted, playDenied, playReveal, setMuted } from "@/lib/reveal-sound";
import { CaseUnlockReveal, REVEAL_MS } from "@/components/case-unlock-reveal";

export const UNLOCK_KEY = "fz-cf001-open";
export const UNLOCKED_PATH = "/projects/case-file-001/unlocked";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

/** Accepted codes: the visitor's local 12-hour time as hhmm, plus or minus a minute. */
function validCodes(now = new Date()): string[] {
  return [-1, 0, 1].map((off) => {
    const t = new Date(now.getTime() + off * 60_000);
    const h = t.getHours() % 12 || 12;
    return `${pad(h)}${pad(t.getMinutes())}`;
  });
}

type Phase = "idle" | "denied" | "granted";

/** The "Unlock the case file" button and its lock screen. */
export function CaseUnlock({ className, label = "Unlock the case file" }: { className?: string; label?: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [muted, setMutedState] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setValue("");
    setPhase("idle");
  }, []);

  useEffect(() => {
    if (!open) return;
    // Warm the hidden page while the visitor types, so a correct key opens it at once
    // even on a slow connection.
    try {
      router.prefetch(UNLOCKED_PATH);
    } catch {
      /* prefetch is a hint only */
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, router]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (phase === "granted") return;
    const digits = value.length === 3 ? `0${value}` : value;
    if (digits.length === 4 && validCodes().includes(digits)) {
      setPhase("granted");
      // Open the case first, celebrate second: mark the unlock and schedule the
      // navigation before anything that could throw on a real device.
      try {
        sessionStorage.setItem(UNLOCK_KEY, "1");
      } catch {
        /* private mode: the page still opens for this visit */
      }
      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      const navDelay = reduced ? 900 : REVEAL_MS - 250;
      window.setTimeout(() => {
        try {
          router.push(UNLOCKED_PATH);
        } catch {
          window.location.assign(UNLOCKED_PATH);
        }
      }, navDelay);
      // Safety net: if the client navigation stalls or fails (slow or flaky
      // network), force a full load so the case file always opens on its own.
      window.setTimeout(() => {
        if (window.location.pathname !== UNLOCKED_PATH) window.location.assign(UNLOCKED_PATH);
      }, navDelay + 5000);
      try {
        if (!reduced) playReveal();
      } catch {
        /* sound is optional and must never block the unlock */
      }
      return;
    }
    setPhase("denied");
    if (!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) playDenied();
    window.setTimeout(() => {
      setValue("");
      setPhase("idle");
      inputRef.current?.focus();
    }, 1100);
  }

  const granted = phase === "granted";
  const denied = phase === "denied";

  return (
    <>
      <button type="button" onClick={() => {
          setMutedState(isMuted());
          setOpen(true);
        }} className={cn("fz-key-btn", className)}>
        <span className="fz-key-ico"><Lock className="h-4 w-4" /></span>
        <span className="relative">{label}</span>
      </button>

      {open && typeof document !== "undefined" ? createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Restricted"
          className={cn("fz-lock-in fz-vault fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto px-4 py-6", granted && "fz-vault-ok", denied && "fz-vault-bad")}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <button type="button" onClick={close} className="fz-vault-close" aria-label="Close lock screen">
            <X className="h-4 w-4" />
            <span>Close</span>
          </button>

          {granted ? <CaseUnlockReveal reduced={typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches} /> : null}

          <button
            type="button"
            onClick={() => {
              const next = !muted;
              setMuted(next);
              setMutedState(next);
            }}
            className="fz-vault-sound"
            aria-label={muted ? "Turn sound on" : "Turn sound off"}
            aria-pressed={!muted}
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>

          <form onSubmit={submit} className={cn("relative w-full max-w-md text-center", granted && "fz-form-out")} autoComplete="off">
            <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-accent">Case 001 · Restricted</p>
            <h2 className="font-display mt-2 text-2xl text-foreground sm:text-3xl">Enter the key</h2>

            <div className="fz-door" aria-hidden="true">
              <i className="fz-ring fz-ring-1" />
              <i className="fz-ring fz-ring-2" />
              <i className="fz-ring fz-ring-3" />
              <i className="fz-ring fz-ring-4" />
              <span className="fz-hub">{granted ? <LockOpen className="h-8 w-8" /> : <Lock className="h-8 w-8" />}</span>
            </div>

            <div
              className={cn("mt-6 flex justify-center gap-2 sm:gap-3", denied && "fz-lock-shake")}
              onClick={() => inputRef.current?.focus()}
            >
              {Array.from({ length: 6 }).map((_, i) => {
                const filled = i < value.length;
                const active = i === value.length && !granted && !denied;
                return (
                  <span
                    key={`${i}-${filled}`}
                    className={cn("fz-slot", filled && "fz-slot-on", active && "fz-slot-active")}
                  >
                    {filled ? "•" : ""}
                  </span>
                );
              })}
            </div>

            <input
              ref={inputRef}
              value={value}
              onChange={(e) => {
                if (phase !== "idle") return;
                setValue(e.target.value.replace(/\D/g, "").slice(0, 6));
              }}
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={6}
              aria-label="Key"
              autoComplete="off"
              className="absolute left-0 top-0 h-px w-px opacity-0"
            />

            <p
              aria-live="polite"
              className={cn(
                "mt-4 h-5 font-mono text-[11px] uppercase tracking-[0.28em] transition-opacity",
                granted ? "text-accent-2 opacity-100" : denied ? "text-red-300 opacity-100" : "opacity-0",
              )}
            >
              {granted ? "Access granted" : "Access denied"}
            </p>

            <button
              type="submit"
              className="mt-4 rounded-full border border-border px-6 py-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted transition hover:border-accent/60 hover:text-accent-2"
            >
              Enter
            </button>
          </form>
        </div>,
        document.body,
      ) : null}
    </>
  );
}
