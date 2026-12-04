import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { btnSecondary } from "@/lib/ui";

/** Locked page for a later case file. Shows nothing about the case itself. */
export function CaseSealed({ number }: { number: string }) {
  return (
    <Container variant="wide" className="py-10 sm:py-14">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-border-gold/40 bg-surface/50 p-6 fz-scan sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(212,175,95,0.18),transparent)]"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent">
              Case File {number}
            </p>
            <span className="-rotate-2 rounded border-2 border-red-400/60 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-red-300/80">
              Sealed
            </span>
          </div>
          <div className="mt-8 flex items-center gap-5">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-[#d4af5f]/40 bg-[#d4af5f]/10 text-[#ecd49b]">
              <Lock className="h-7 w-7" />
            </span>
            <p className="font-display max-w-2xl text-2xl font-medium leading-snug text-foreground sm:text-4xl">
              This file is still in the cabinet.
            </p>
          </div>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            It opens after Case File 001 closes. Until then there is nothing to
            read here. Finish the first case and come back.
          </p>
          <div className="mt-6 space-y-2" aria-hidden="true">
            {[88, 70, 52].map((w) => (
              <div key={w} className="h-3 rounded-sm bg-foreground/80" style={{ width: `${w}%`, maxWidth: "40rem" }} />
            ))}
            <p className="pt-1 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">[ redacted ]</p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/projects/case-file-001" className={btnSecondary}>
              Go to Case File 001
              <ArrowRight className="h-4 w-4" />
            </Link>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af5f]/40 bg-[#d4af5f]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#ecd49b]">
              <Lock className="h-3 w-3" />
              Opens after Case 001 closes
            </div>
          </div>
        </div>
      </Reveal>
    </Container>
  );
}
