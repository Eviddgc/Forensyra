import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { ProjectsHero } from "@/components/projects-hero";
import { ProjectsList } from "@/components/projects-list";
import { pageMetadata } from "@/lib/seo";
import { getEntries } from "@/lib/content";
import { JsonLd } from "@/components/json-ld";
import { collectionSchema, breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata("/projects", "Digital Forensics Mock Cases & Case Studies | FORENSYRA", "Browse FORENSYRA case files: realistic digital forensics mock cases and cyber forensics case studies built from public sample evidence.");

export default async function ProjectsPage() {
  const projects = await getEntries("projects");

  return (
    <>
      <JsonLd
        data={[
          collectionSchema("Digital forensics mock cases and case studies", "/projects", "FORENSYRA case files: realistic digital forensics mock cases built from public sample evidence.", projects.filter((p) => !p.sealed).map((p) => ({ name: p.title, path: `/projects/${p.slug}` }))),
          breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Case files", path: "/projects" }]),
        ]}
      />
      {/* Sections 1–2 (announcement + navigation) and 9 (footer) are part of
          the root layout so every page shares them. */}
      <ProjectsHero
        description="Our flagship work: complete, publicly documented investigations built by the whole team from legal sample evidence."
      />

      <Container variant="wide">
        <ProjectsList projects={projects} />
      </Container>

      {/* CTA banner */}
      <Container variant="wide" className="pb-8 sm:pb-10">
        <Reveal>
          <section className="relative overflow-hidden rounded-3xl border border-[#d4af5f]/30">
            <div className="absolute inset-0 bg-[#0c1119]" />
            <svg
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[70%] w-full"
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
            >
              <path
                d="M0 220 C 240 140 420 260 720 180 C 1020 100 1200 240 1440 160 L 1440 320 L 0 320 Z"
                fill="url(#proj-cta-a)"
              />
              <path
                d="M0 260 C 260 190 480 290 760 230 C 1040 170 1220 270 1440 210 L 1440 320 L 0 320 Z"
                fill="url(#proj-cta-b)"
              />
              <path
                d="M0 220 C 240 140 420 260 720 180 C 1020 100 1200 240 1440 160"
                stroke="rgba(214,176,104,0.3)"
                strokeWidth="1"
              />
              <defs>
                <linearGradient id="proj-cta-a" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22262f" />
                  <stop offset="100%" stopColor="#0c1119" />
                </linearGradient>
                <linearGradient id="proj-cta-b" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1d1e23" />
                  <stop offset="100%" stopColor="#080D15" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute left-1/2 top-[30%] h-40 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-3xl" />
            <div className="fx-scanlines absolute inset-0 opacity-[0.12]" />

            <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:p-16">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
                  Join the Collective
                </p>
                <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                  Work a realistic investigation
                </h2>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
                  The founding team now builds Case File 001 from start to published
                  report.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/team"
                    className="fx-shine inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] font-semibold text-ink transition hover:bg-accent-2 hover:shadow-[0_18px_40px_-14px] hover:shadow-accent/70"
                  >
                    Meet the team
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d4af5f]/40 bg-background/40 px-6 py-3 text-[15px] font-medium text-foreground backdrop-blur-sm transition hover:border-accent hover:text-accent-2"
                  >
                    Talk to us
                  </a>
                </div>
              </div>

              <div className="hidden lg:block">
                <p className="fx-accent-type text-right text-3xl font-medium italic leading-snug xl:text-4xl">
                  Realistic Cases
                  <br />
                  Real Skills
                  <br />
                  Real Impact
                </p>
              </div>
            </div>
          </section>
        </Reveal>
      </Container>
    </>
  );
}
