import Link from "next/link";
import { Eye, FileSearch, Fingerprint, Lock, Users } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { CaseUnlock } from "@/components/case-unlock";
import { btnSecondary } from "@/lib/ui";

const CLUES = [
  {
    icon: FileSearch,
    label: "The question",
    text: "Did confidential research leave the company, and if it did, how? Every answer has to come from the evidence itself.",
  },
  {
    icon: Fingerprint,
    label: "The evidence",
    text: "Real digital evidence, not a staged lab. Disks, removable media and the traces a person leaves behind without meaning to.",
  },
  {
    icon: Users,
    label: "The team",
    text: "Thirteen investigators, each with a defined job. Together they have to agree on one account of what happened.",
  },
];

const SEALED = [
  { title: "Evidence register", note: "Opens with the final report", rows: [62, 78, 54, 70] },
  { title: "Hash values and custody log", note: "Opens with the final report", rows: [88, 64, 80, 58] },
  { title: "Investigation plan", note: "Opens with the final report", rows: [72, 50, 84, 66] },
  { title: "The full scenario", note: "Revealed when the case closes", rows: [90, 76, 60, 82] },
];

/**
 * Public teaser for a case file that is still being worked. It shows a taste
 * of the case and keeps the granular detail sealed until the report is out.
 */
export function CaseTeaser() {
  return (
    <Container variant="wide" className="py-10 sm:py-14">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-border-gold/40 bg-surface/50 p-6 fz-scan sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(212,175,95,0.18),transparent)]"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent">Case brief</p>
            <span className="-rotate-2 rounded border-2 border-red-400/60 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-red-300/80">
              Sealed
            </span>
          </div>
          <p className="font-display mt-5 max-w-3xl text-2xl font-medium leading-snug text-foreground sm:text-4xl">
            A manager. A rival company. A set of devices seized at the checkpoint.
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Somewhere inside them is the answer to one question. The team is
            working through it now, one artefact at a time. We are not telling
            you how it ends.
          </p>
          <div className="mt-6 space-y-2" aria-hidden="true">
            {[92, 78, 64].map((w) => (
              <div key={w} className="h-3 rounded-sm bg-foreground/80" style={{ width: `${w}%`, maxWidth: "46rem" }} />
            ))}
            <p className="pt-1 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">[ redacted ]</p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <CaseUnlock />
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af5f]/40 bg-[#d4af5f]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#ecd49b]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d4af5f] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#d4af5f]" />
              </span>
              Investigation in progress
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {CLUES.map(({ icon: Icon, label, text }, i) => (
          <Reveal key={label} delay={i * 80}>
            <div className="h-full rounded-2xl border border-[#d4af5f]/25 bg-[#151922]/50 p-6">
              <Icon className="h-5 w-5 text-accent" />
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.25em] text-accent">{label}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="mt-12 flex items-center gap-3">
          <Eye className="h-4 w-4 text-accent" />
          <h2 className="font-display text-xl font-medium text-foreground sm:text-2xl">Sealed until the report</h2>
        </div>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          The detail is held back on purpose. It opens when the final report is published.
        </p>
      </Reveal>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {SEALED.map(({ title, note, rows }, i) => (
          <Reveal key={title} delay={i * 70}>
            <div className="relative overflow-hidden rounded-2xl border border-border bg-surface/40 p-6">
              <div aria-hidden="true" className="select-none space-y-2.5 blur-[3px]">
                {rows.map((w, r) => (
                  <div key={r} className="flex items-center gap-3">
                    <span className="h-2.5 w-12 rounded bg-accent/25" />
                    <span className="h-2.5 rounded bg-foreground/15" style={{ width: `${w}%` }} />
                  </div>
                ))}
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-background/55 text-center">
                <Lock className="h-5 w-5 text-accent" />
                <p className="font-display text-base text-foreground">{title}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{note}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl border border-[#d4af5f]/25 bg-[#151922]/50 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="font-display text-xl text-foreground">Want to see how it ends?</p>
            <p className="mt-1 text-sm text-muted">
              Get Phase 2 updates and be first to read the final report when it lands.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/apply" className={btnSecondary}>
              Get Phase 2 updates
            </Link>
            <Link href="/projects" className={btnSecondary}>
              All case files
            </Link>
          </div>
        </div>
        <p className="mt-6 text-xs text-muted">
          Built on public, legal practice evidence from NIST CFReDS. Real artefacts, no real victims, handled under chain-of-custody rules.
        </p>
      </Reveal>
    </Container>
  );
}
