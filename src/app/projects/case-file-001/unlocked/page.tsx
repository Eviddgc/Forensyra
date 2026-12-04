import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, LockOpen } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { HeroSection } from "@/components/heroes/hero-backdrop";
import { Markdown } from "@/components/markdown";
import { CaseWorkbench } from "@/components/case-workbench";
import { UnlockGate } from "@/components/unlock-gate";
import { getEntry } from "@/lib/content";

export const metadata: Metadata = {
  title: "Case File 001 · Full file",
  robots: { index: false, follow: false, nocache: true },
};

export default async function UnlockedCasePage() {
  const entry = await getEntry("vault", "case-file-001");
  if (!entry) notFound();

  return (
    <UnlockGate backTo="/projects/case-file-001">
      <HeroSection variant="case">
        <Container variant="wide" className="relative z-10 flex min-h-[200px] items-center pb-4 pt-12 sm:pt-14">
          <Reveal className="max-w-3xl">
            <Link
              href="/projects/case-file-001"
              className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-accent"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to the teaser
            </Link>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-accent-2">
              <LockOpen className="h-3.5 w-3.5" />
              File unsealed
            </div>
            <h1 className="font-display mt-5 text-3xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {entry.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              You found the key. This is the full case file, everything the public page keeps sealed.
            </p>
          </Reveal>
        </Container>
      </HeroSection>

      <Container variant="wide" className="pt-2">
        <Reveal>
          <CaseWorkbench
            evidence={entry.evidence}
            plan={entry.plan}
            deliverables={entry.deliverables}
            sourceUrl={entry.links[0]?.url}
          />
        </Reveal>
      </Container>

      <Container variant="reading" className="py-10">
        <div className="min-w-0 max-w-3xl">
          <Reveal>
            <Markdown html={entry.content} />
          </Reveal>
        </div>
      </Container>
    </UnlockGate>
  );
}
