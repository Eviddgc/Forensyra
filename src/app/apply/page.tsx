import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Lock, MessageCircle } from "lucide-react";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { pageMetadata } from "@/lib/seo";
import { getSite } from "@/lib/site";
import { btnPrimary } from "@/lib/ui";

export const metadata: Metadata = pageMetadata("/apply", "Apply to FORENSYRA | Phase 1 Filled, Phase 2 Updates", "Phase 1 team applications are filled. Get Phase 2 updates for the FORENSYRA DFIR collective for students.");

export default async function ApplyPage() {
  const site = getSite();

  return (
    <>
      <PageHeader
        eyebrow="Recruiting"
        title="Team Application"
        description="Phase 1 applications are filled — the founding team is complete."
      />

      <Container variant="form" className="py-8 sm:py-10">
        <div className="mx-auto max-w-3xl rounded-3xl border border-[#d4af5f]/30 bg-[#151922]/50 p-8 text-center sm:p-10">
          <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-accent">
            <Lock className="h-5 w-5" />
          </span>
          <h2 className="font-display mt-5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Phase 1 is filled
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
            Every founding-team seat is now taken. Thank you to everyone who
            applied — the response was amazing. New roles open with Phase 2,
            so stay tuned.
          </p>
          <p className="mx-auto mt-2 max-w-xl text-[15px] leading-relaxed text-muted">
            Mentor and advisor applications are still open.
          </p>
          <div className="mt-8 rounded-2xl border border-[#25D366]/30 bg-[#25D366]/5 p-6 sm:p-7">
            <span className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 text-[#25D366]">
              <MessageCircle className="h-4 w-4" />
            </span>
            <h3 className="font-display mt-3 text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              Get Phase 2 updates first
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
              Join our WhatsApp group for faster updates on Phase 2 roles,
              dates and next steps.
            </p>
            <a
              href="https://chat.whatsapp.com/K1wBMVZ4z2n0w6NA7Gbu4M"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-[15px] font-semibold text-[#0b141a] transition hover:bg-[#1fbc59]"
            >
              Join the WhatsApp group
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href="/apply/mentor" className={btnPrimary}>
              Mentor / Advisor
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/team"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d4af5f]/40 bg-background/40 px-6 py-3 text-[15px] font-medium text-foreground backdrop-blur-sm transition hover:border-accent hover:text-accent-2"
            >
              Meet the founding team
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <p className="mt-6 text-xs text-muted">
            Questions? Write to us at{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-medium text-accent-2 underline decoration-accent/40 underline-offset-2 transition hover:text-accent"
            >
              {site.email}
            </a>
          </p>
        </div>
      </Container>
    </>
  );
}
