import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";

/** Homepage band: the EVID DGC mark, large, so visitors learn who is behind FORENSYRA. */
export function EvidDgcSpotlight({ name }: { name: string }) {
  return (
    <section aria-label="EVID DGC" className="relative">
      <Container variant="wide" className="pt-4 sm:pt-6">
        <Reveal>
          <div className="fx-glass relative overflow-hidden rounded-[28px] border border-border-gold/50 px-6 py-8 shadow-[0_0_60px_-24px] shadow-accent/50 sm:px-10 sm:py-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent"
            />
            <div className="relative flex flex-col items-center gap-6 text-center sm:flex-row sm:gap-10 sm:text-left">
              <span className="relative flex h-32 w-32 shrink-0 items-center justify-center sm:h-40 sm:w-40">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(214,176,104,0.32),rgba(214,176,104,0.07)_62%,transparent_72%)]"
                />
                <span aria-hidden="true" className="absolute inset-0 rounded-full border border-accent/35" />
                <span aria-hidden="true" className="absolute inset-[8px] rounded-full border border-accent/15" />
                <Image
                  src="/evid-dgc-mark.png"
                  alt="EVID DGC logo"
                  width={256}
                  height={256}
                  sizes="160px"
                  className="relative h-[72%] w-[72%] object-contain drop-shadow-[0_0_14px_rgba(214,176,104,0.5)]"
                />
              </span>
              <div className="min-w-0 flex-1">
                <p className="fx-eyebrow text-accent">A community initiative of</p>
                <h2 className="font-display mt-3 text-[2.4rem] font-semibold leading-none tracking-[0.12em] text-accent sm:text-[3.4rem]">
                  EVID DGC
                </h2>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
                  {name} is a community initiative of EVID DGC. Follow EVID DGC on
                  LinkedIn to see what we are building.
                </p>
              </div>
              <a
                href="https://linkedin.com/company/evid-dgc"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit EVID DGC on LinkedIn (opens in a new tab)"
                className="fx-gold-btn inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-[14.5px] font-semibold transition hover:brightness-110"
              >
                Visit EVID DGC
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
