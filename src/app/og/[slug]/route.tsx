import { notFound } from "next/navigation";
import { renderOgCard } from "@/lib/og";
import { OG_PAGES } from "@/lib/og-pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(OG_PAGES).map((slug) => ({ slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = OG_PAGES[slug];
  if (!page) notFound();
  return renderOgCard({ kind: page.kind, title: page.title, subtitle: page.subtitle, footer: ["forensyra.in"] });
}
