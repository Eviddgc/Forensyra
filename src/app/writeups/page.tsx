import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { WriteupsHero } from "@/components/writeups-hero";
import { WriteupsList } from "@/components/writeups-list";
import { pageMetadata } from "@/lib/seo";
import { getEntries } from "@/lib/content";
import { JsonLd } from "@/components/json-ld";
import { collectionSchema, breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata("/writeups", "Digital Forensics Writeups & DFIR Tutorials | FORENSYRA", "Beginner-friendly digital forensics writeups on evidence handling, Windows artefacts, timelines and reporting, by FORENSYRA members.");

export default async function WriteupsPage() {
  const writeups = await getEntries("writeups");

  return (
    <>
      <JsonLd
        data={[
          collectionSchema("Digital forensics writeups and DFIR tutorials", "/writeups", "Beginner-friendly digital forensics writeups by FORENSYRA members.", writeups.map((w) => ({ name: w.title, path: `/writeups/${w.slug}` }))),
          breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Write-ups", path: "/writeups" }]),
        ]}
      />
      {/* Sections 1–2 (announcement + navigation) and 9 (footer) are part of
          the root layout so every page shares them. */}
      <WriteupsHero description="Investigation logs, tutorials, and research — documented as we learn and as cases progress." />

      <Container variant="wide">
        <WriteupsList writeups={writeups} />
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
                fill="url(#wu-cta-a)"
              />
              <path
                d="M0 260 C 260 190 480 290 760 230 C 1040 170 1220 270 1440 210 L 1440 320 L 0 320 Z"
                fill="url(#wu-cta-b)"
              />
              <path
                d="M0 220 C 240 140 420 260 720 180 C 1020 100 1200 240 1440 160"
                stroke="rgba(214,176,104,0.3)"
                strokeWidth="1"
              />
              <defs>
                <linearGradient id="wu-cta-a" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22262f" />
                  <stop offset="100%" stopColor="#0c1119" />
                </linearGradient>
                <linearGradient id="wu-cta-b" x1="0" y1="0" x2="0" y2="1">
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
                  Share what you learn
                </h2>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
                  Document your analysis, publish your write-ups, and help the next
                  cohort learn faster.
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
                  Learn
                  <br />
                  Document
                  <br />
                  Publish
                </p>
              </div>
            </div>
          </section>
        </Reveal>
      </Container>
    </>
  );
}
