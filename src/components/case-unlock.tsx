"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Lock, LockOpen } from "lucide-react";
import { cn } from "@/lib/utils";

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
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setValue("");
    setPhase("idle");
  }, []);

  useEffect(() => {
    if (!open) return;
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
  }, [open, close]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (phase === "granted") return;
    const digits = value.length === 3 ? `0${value}` : value;
    if (digits.length === 4 && validCodes().includes(digits)) {
      setPhase("granted");
      try {
        sessionStorage.setItem(UNLOCK_KEY, "1");
      } catch {
        /* private mode: the page still opens for this visit */
      }
      window.setTimeout(() => router.push(UNLOCKED_PATH), 900);
      return;
    }
    setPhase("denied");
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
      <button type="button" onClick={() => setOpen(true)} className={cn("fz-key-btn", className)}>
        <span className="fz-key-ico"><Lock className="h-4 w-4" /></span>
        <span className="relative">{label}</span>
      </button>

      {open && typeof document !== "undefined" ? createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Restricted"
          className="fz-lock-in fz-scan fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#05080e]/97 px-4 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_42%,rgba(212,175,95,0.12),transparent_70%)]"
          />
          <button
            type="button"
            onClick={close}
            className="absolute right-5 top-5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition hover:text-accent-2"
          >
            Close
          </button>

          <form onSubmit={submit} className="relative w-full max-w-md text-center" autoComplete="off">
            <div
              className={cn(
                "mx-auto flex h-16 w-16 items-center justify-center rounded-full border transition-colors duration-300",
                granted
                  ? "border-accent bg-accent/15 text-accent-2"
                  : denied
                    ? "border-red-400/50 bg-red-400/10 text-red-300"
                    : "border-[#d4af5f]/40 bg-[#d4af5f]/5 text-accent",
              )}
            >
              {granted ? <LockOpen className="h-6 w-6" /> : <Lock className="h-6 w-6" />}
            </div>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.34em] text-accent">Case 001 · Restricted</p>
            <h2 className="font-display mt-3 text-2xl text-foreground sm:text-3xl">Enter the key</h2>

            <div
              className={cn("mt-8 flex justify-center gap-2.5 sm:gap-3", denied && "fz-lock-shake")}
              onClick={() => inputRef.current?.focus()}
            >
              {Array.from({ length: 6 }).map((_, i) => {
                const filled = i < value.length;
                const active = i === value.length && !granted && !denied;
                return (
                  <span
                    key={i}
                    className={cn(
                      "flex h-14 w-11 items-center justify-center rounded-xl border bg-surface/60 font-mono text-xl transition sm:h-16 sm:w-12",
                      granted
                        ? "border-accent text-accent-2"
                        : denied
                          ? "border-red-400/50 text-red-300"
                          : active
                            ? "border-accent shadow-[0_0_0_3px_rgba(212,175,95,0.14)]"
                            : filled
                              ? "border-[#d4af5f]/50 text-accent-2"
                              : "border-border text-muted",
                    )}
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
                "mt-6 h-5 font-mono text-[11px] uppercase tracking-[0.28em] transition-opacity",
                granted ? "text-accent-2 opacity-100" : denied ? "text-red-300/90 opacity-100" : "opacity-0",
              )}
            >
              {granted ? "Access granted" : "Access denied"}
            </p>
            <button
              type="submit"
              className="mt-4 rounded-full border border-border px-5 py-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted transition hover:border-accent/60 hover:text-accent-2"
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
