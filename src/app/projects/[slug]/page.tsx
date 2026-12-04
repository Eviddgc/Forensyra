import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, Hash, Layers } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { HeroSection } from "@/components/heroes/hero-backdrop";
import { Markdown } from "@/components/markdown";
import { JsonLd } from "@/components/json-ld";
import { ArticleToc } from "@/components/article-toc";
import { ArticleNav } from "@/components/article-nav";
import { CiteBlock } from "@/components/cite-block";
import { CaseSealed } from "@/components/case-sealed";
import { CaseTeaser } from "@/components/case-teaser";
import { CaseWorkbench } from "@/components/case-workbench";
import { pageMetadata, CASE_SEO } from "@/lib/seo";
import { articleSchema, breadcrumbSchema } from "@/lib/structured-data";
import { btnSecondary } from "@/lib/ui";
import { getEntries, getEntry, getSlugs } from "@/lib/content";
import { extractToc, readingTime } from "@/lib/toc";
import { formatDate } from "@/lib/utils";
import { getSite } from "@/lib/site";

export function generateStaticParams() {
  return getSlugs("projects").map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = await getEntry("projects", slug);
  if (!entry) return { title: "Case file" };
  const path = `/projects/${slug}`;
  const seo = CASE_SEO[slug];
  const metadata = pageMetadata(
    path,
    seo?.title ?? `${entry.title} | FORENSYRA`,
    seo?.description ?? entry.description ?? "",
    entry.sealed ? { index: false, follow: false } : undefined,
  );
  // Each article has its own generated 1200x630 preview.
  const image = { url: `${path}/opengraph-image`, width: 1200, height: 630, alt: entry.title };
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: "article", images: [image],
      ...(entry.date ? { publishedTime: entry.date } : {}),
      ...(entry.updated ? { modifiedTime: entry.updated } : {}),
    },
    twitter: { ...metadata.twitter, card: "summary_large_image", images: [image] },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = await getEntry("projects", slug);
  if (!entry) notFound();

  const site = getSite();
  const all = await getEntries("projects");
  const index = all.findIndex((item) => item.slug === slug);
  const prev = index > 0 ? all[index - 1] : null;
  const next = index >= 0 && index < all.length - 1 ? all[index + 1] : null;
  const toc = extractToc(entry.content);
  const minutes = readingTime(entry.raw);
  const url = `${site.url}/projects/${slug}`;
  const citation = `${site.name} (${entry.date ? new Date(entry.date).getFullYear() : new Date().getFullYear()}). "${entry.title}". Case file, ${entry.status ? entry.status.toLowerCase() : "planned"}.`;

  return (
    <>
      <JsonLd
        data={[articleSchema(entry, `/projects/${slug}`), breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Case board", path: "/projects" },
          { name: entry.title, path: `/projects/${slug}` },
        ])]}
      />
      {/* Hero */}
      <HeroSection variant="case">
        <Container variant="wide" className="relative z-10 flex min-h-[220px] items-center pb-4 pt-12 sm:min-h-[240px] sm:pt-14">
          <Reveal className="max-w-3xl">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-accent"
            >
              <ArrowLeft className="h-4 w-4" />
              All case files
            </Link>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-accent/50 bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-accent-2">
                {entry.caseType ?? "Case file"}
              </span>
              {entry.status ? (
                <span className="inline-flex items-center rounded-full border border-[#d4af5f]/40 bg-[#d4af5f]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#ecd49b]">
                  {entry.status}
                </span>
              ) : null}
              {entry.pinned ? (
                <span className="inline-flex items-center rounded-full border border-warning/40 bg-warning/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-warning">
                  Pinned
                </span>
              ) : null}
            </div>
            <h1 className="font-display mt-5 text-3xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {entry.title}
            </h1>
            {entry.description ? (
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
                {entry.description}
              </p>
            ) : null}
            {entry.teaser || entry.sealed ? null : <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted">
              {entry.date ? (
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-accent" />
                  Opened {formatDate(entry.date)}
                </span>
              ) : null}
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-accent" />
                {minutes} min read
              </span>
            </div>}
          </Reveal>
        </Container>
      </HeroSection>

      {entry.sealed ? (
        <CaseSealed number={entry.slug.slice(-3)} />
      ) : entry.teaser ? (
        <CaseTeaser />
      ) : (
      <>
      {/* Interactive workbench */}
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

      <Container variant="reading" className="grid gap-12 py-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="min-w-0">
          {toc.length > 1 ? (
            <details className="mb-8 rounded-2xl border border-border bg-surface/40 px-5 py-4 lg:hidden">
              <summary className="cursor-pointer font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                On this page
              </summary>
              <div className="mt-3">
                <ArticleToc items={toc} />
              </div>
            </details>
          ) : null}

          <Reveal>
            <Markdown html={entry.content} />
          </Reveal>

          <CiteBlock citation={citation} url={url} />
          <ArticleNav prev={prev} next={next} basePath="/projects" />
        </div>

        <aside className="space-y-4">
          <ArticleToc items={toc} />

          <Reveal delay={80}>
            <div className="rounded-2xl border border-[#d4af5f]/25 bg-[#151922]/50 p-6">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
                Case details
              </p>
              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Layers className="mt-0.5 h-4 w-4 text-muted" />
                  <div>
                    <dt className="text-muted">Status</dt>
                    <dd className="text-foreground">{entry.status ?? "Planned"}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="mt-0.5 h-4 w-4 text-muted" />
                  <div>
                    <dt className="text-muted">Opened</dt>
                    <dd className="text-foreground">{formatDate(entry.date)}</dd>
                  </div>
                </div>
                {entry.updated ? (
                  <div className="flex items-start gap-3">
                    <Calendar className="mt-0.5 h-4 w-4 text-muted" />
                    <div>
                      <dt className="text-muted">Updated</dt>
                      <dd className="text-foreground">{formatDate(entry.updated)}</dd>
                    </div>
                  </div>
                ) : null}
              </dl>
            </div>
          </Reveal>

          {entry.evidence.length > 0 ? (
            <Reveal delay={140}>
              <div className="rounded-2xl border border-[#d4af5f]/25 bg-[#151922]/50 p-6">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
                  Evidence
                </p>
                <ul className="mt-4 space-y-2 text-sm text-muted">
                  {entry.evidence.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Hash className="h-3.5 w-3.5 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ) : null}

          {entry.tags.length > 0 ? (
            <Reveal delay={200}>
              <div className="rounded-2xl border border-[#d4af5f]/25 bg-[#151922]/50 p-6">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
                  Tags
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full border border-[#d4af5f]/30 bg-[#10141c]/60 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ) : null}

          <Reveal delay={260}>
            <Link href="/apply" className={btnSecondary}>
              Get Phase 2 updates
            </Link>
          </Reveal>
        </aside>
      </Container>
      </>
      )}
    </>
  );
}
