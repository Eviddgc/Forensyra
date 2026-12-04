import type { Metadata } from "next";
import { getSite } from "@/lib/site";
import { OG_PAGES } from "@/lib/og-pages";

/**
 * Per-page `alternates` for the metadata API.
 *
 * Next *replaces* the `alternates` object when a page defines it — it does not
 * deep-merge with the root layout's — so the feed discovery link has to be
 * re-declared next to the canonical URL. Declaring a canonical on its own
 * would otherwise silently drop the RSS <link> from that page.
 */
export function pageAlternates(path: string): Metadata["alternates"] {
  const site = getSite();
  return {
    canonical: path,
    types: {
      "application/rss+xml": [
        { url: "/feed.xml", title: `${site.name} — RSS` },
      ],
    },
  };
}

/** Build complete per-page social metadata. Nested metadata is not deep-merged. */
export function pageMetadata(
  path: string,
  title: string,
  description: string,
  robots?: Metadata["robots"],
): Metadata {
  const site = getSite();
  const socialTitle = /FORENSYRA/i.test(title) ? title : `${title} | ${site.name}`;
  const ogSlug = path.replace(/^\//, "");
  const image = {
    url: ogSlug in OG_PAGES ? `/og/${ogSlug}` : "/opengraph-image",
    width: 1200,
    height: 630,
    alt: ogSlug in OG_PAGES ? OG_PAGES[ogSlug].title : `${site.name} - ${site.descriptor}`,
  };
  return {
    title: { absolute: socialTitle },
    description,
    alternates: pageAlternates(path),
    openGraph: { type: "website", siteName: site.name, title: socialTitle, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [image] },
    ...(robots ? { robots } : {}),
  };
}

/** Hand-written search titles/descriptions for case files (keyword-led, unique). */
export const CASE_SEO: Record<string, { title: string; description: string }> = {
  "case-file-001": {
    title: "Case File 001: Data Leakage Mock Investigation | FORENSYRA",
    description: "Our flagship cyber forensics case study: a suspected insider, seized devices, one question. Did the data leave? Self-paced, spoiler-free overview.",
  },
};
