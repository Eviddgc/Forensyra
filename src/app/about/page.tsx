import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutHero } from "@/components/about/about-hero";
import { Collective } from "@/components/about/collective";
import { Purpose } from "@/components/about/purpose";
import { Approach } from "@/components/about/approach";
import { Leadership } from "@/components/about/leadership";
import { JoinCta } from "@/components/home/join-cta";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { getEntry } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { getSite } from "@/lib/site";

export const metadata: Metadata = pageMetadata("/about", "About FORENSYRA | Digital Forensics Collective for Students", "A student-led digital forensics and DFIR collective helping Indian students and early-career professionals learn through legal mock investigations.");

/** Used only if the leadership entry is missing from the CMS. */
const FOUNDER_FALLBACK = {
  name: "Gopi Chand",
  role: "Lead Forensic Investigator",
  description:
    "Founder and lead of Forensyra. Sets each case's direction, validates findings, and approves the published reports.",
};

export default async function AboutPage() {
  const page = await getEntry("pages", "about");
  if (!page) notFound();

  const site = getSite();
  const founderEntry = await getEntry("team", "gopi-chand");

  const founder = {
    name: founderEntry?.title ?? FOUNDER_FALLBACK.name,
    role: founderEntry?.role ?? FOUNDER_FALLBACK.role,
    description: founderEntry?.description ?? FOUNDER_FALLBACK.description,
  };

  return (
    <>
      {/* Sections 1–2 (announcement + navigation) and 9 (footer) are part of
          the root layout so every page shares them. */}
      <AboutHero name={site.name} subtitle={page.description ?? site.tagline} />

      <Container variant="wide" className="space-y-10 py-8 sm:py-10">
        <Reveal>
          <Collective
            name={site.name}
            descriptor={site.descriptor}
            motto={site.motto}
          />
        </Reveal>
        <Reveal delay={60}>
          <Purpose />
        </Reveal>
        <Reveal delay={120}>
          <Approach />
        </Reveal>
        <Reveal delay={180}>
          <Leadership
            founder={founder}
            name={site.name}
            descriptor={site.descriptor}
            tagline={site.tagline}
            motto={site.motto}
          />
        </Reveal>
        <Reveal delay={240}>
          <JoinCta
            applyUrl="/team"
            eyebrow="Join the Collective"
            title="Build your DFIR portfolio with us"
            description="Phase 1 seats are filled. The team now practises on legal mock cases and publishes real work together — Phase 2 opens later."
            applyLabel="Meet the team"
          />
        </Reveal>
      </Container>
    </>
  );
}
