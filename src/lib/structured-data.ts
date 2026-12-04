import { getSite } from "@/lib/site";
import type { Entry } from "@/lib/content";

type Ld = Record<string, unknown>;

/**
 * Schema.org structured data. Kept in one place so the layout, article pages
 * and the roles list all describe FORENSYRA the same way to search engines.
 */

const SOCIAL_KEYS = ["linkedin", "instagram", "youtube"] as const;

/**
 * `sameAs` wants identity URLs (profiles) rather than individual posts, so a
 * LinkedIn *post* permalink is left out until it points at a profile
 * (/in/…, /company/…). It still appears as a footer link.
 */
const LINKEDIN_POST = /linkedin\.com\/(posts|feed\/update)\//;

export function organizationSchema(): Ld {
  const site = getSite();
  const sameAs = SOCIAL_KEYS.map((key) => site.social[key])
    .filter(Boolean)
    .filter((url) => !LINKEDIN_POST.test(url));
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "EducationalOrganization"],
    "@id": `${site.url}/#organization`,
    areaServed: { "@type": "Country", name: "India" },
    audience: {
      "@type": "Audience",
      audienceType: "Students and early-career professionals in digital forensics, DFIR and cybersecurity",
    },
    name: site.name,
    alternateName: site.descriptor,
    url: site.url,
    logo: `${site.url}/brand-mark.png`,
    email: site.email,
    description: site.description,
    slogan: site.tagline,
    knowsAbout: [
      "Digital forensics",
      "Incident response",
      "Evidence handling",
      "Chain of custody",
      "Malware analysis",
      "Network forensics",
      "DFIR",
      "Mock investigations",
      "Cyber forensics case studies",
      "DFIR career roadmap India",
    ],
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteSchema(): Ld {
  const site = getSite();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    description: site.description,
    inLanguage: "en",
    publisher: { "@type": "Organization", name: site.name },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${site.url}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbSchema(
  trail: Array<{ name: string; path: string }>,
): Ld {
  const site = getSite();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function articleSchema(entry: Entry, path: string): Ld {
  const site = getSite();
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: entry.title,
    description: entry.description ?? "",
    url: `${site.url}${path}`,
    mainEntityOfPage: `${site.url}${path}`,
    image: `${site.url}${path}/opengraph-image`,
    ...(entry.date ? { datePublished: entry.date } : {}),
    ...(entry.updated ? { dateModified: entry.updated } : {}),
    ...(entry.author ? { author: { "@type": /^forensyra$/i.test(entry.author) ? "Organization" : "Person", name: entry.author } } : { author: { "@id": `${site.url}/#organization` } }),
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: { "@type": "ImageObject", url: `${site.url}/brand-mark.png` },
    },
    keywords: entry.tags.join(", "),
    inLanguage: "en",
  };
}

/** CollectionPage + ItemList for index pages (case files, write-ups). */
export function collectionSchema(
  name: string,
  path: string,
  description: string,
  items: Array<{ name: string; path: string }>,
): Ld {
  const site = getSite();
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: `${site.url}${path}`,
    isPartOf: { "@id": `${site.url}/#organization` },
    inLanguage: "en",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${site.url}${item.path}`,
        name: item.name,
      })),
    },
  };
}

/**
 * FAQPage schema built only from a visible "Frequently asked questions"
 * section in the article itself (### question, paragraph answer). Returns
 * null when the page has no such section, so schema never outruns the text.
 */
export function faqSchemaFromMarkdown(raw: string): Ld | null {
  const start = raw.search(/^##\s+Frequently asked questions\s*$/im);
  if (start < 0) return null;
  const section = raw.slice(start).replace(/^##[^\n]*\n/, "");
  const parts = section.split(/^###\s+/m).slice(1);
  const plain = (s: string) =>
    s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*_`]/g, "").replace(/\s+/g, " ").trim();
  const items = parts
    .map((part) => {
      const [q, ...rest] = part.split("\n");
      const answer = plain(rest.join(" ").split(/^##\s/m)[0]);
      return { q: plain(q), a: answer };
    })
    .filter((item) => item.q && item.a);
  if (items.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
