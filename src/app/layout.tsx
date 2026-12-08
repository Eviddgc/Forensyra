import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Announcement } from "@/components/announcement";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SiteBackground } from "@/components/background/site-background";
import { Preloader } from "@/components/preloader";
import { ScrollProgress } from "@/components/scroll-progress";
import { JsonLd } from "@/components/json-ld";
import { organizationSchema, websiteSchema } from "@/lib/structured-data";
import { CommandPalette } from "@/components/command-palette";
import { getSearchIndex } from "@/lib/search";
import { getSite } from "@/lib/site";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const site = getSite();

// Runs before the page paints so the intro overlay is only shown to new
// sessions (no flash for returning visitors).
const INTRO_SCRIPT = `(function(){try{var s=sessionStorage.getItem('fx-intro-seen');var r=document.documentElement;if(s){r.classList.add('intro-seen');}else{r.classList.add('intro-active');}}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.descriptor}`,
    template: `${site.name} | %s`,
  },
  description: site.description,
  applicationName: site.name,
  verification: { google: "VKuZj2qL3v-NMsjc0n5ko4LMaCFLKxGIWD_C1bWJnVA" },
  authors: [{ name: site.name, url: site.url }],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.descriptor}`,
    description: site.description,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.descriptor}`,
    description: site.tagline,
  },
  alternates: {
    types: {
      "application/rss+xml": [{ url: "/feed.xml", title: `${site.name} — RSS` }],
    },
  },
  manifest: "/manifest.webmanifest",
  icons: {
    // Declared explicitly because setting `icons` replaces Next's file-based
    // app/icon.png and app/apple-icon.png links; keep them in sync with the
    // hashed URLs Next generates for those files.
    icon: [{ url: "/icon.png", type: "image/png", sizes: "256x256" }],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
    other: [
      // Scrapers that cannot fetch the og:image (slow cold start, blocked
      // fetch) fall back to page <img> tags; on this site those include the
      // EVID DGC logo. image_src gives them a FORENSYRA-branded fallback so
      // link previews never pick the parent-community logo by accident.
      { rel: "image_src", url: `${site.url}/opengraph-image` },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#080D15",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { docs } = await getSearchIndex();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${plexMono.variable} ${playfair.variable}`}
    >
      {/*
        Browser extensions (Grammarly, password managers, translators) inject
        attributes such as data-gr-ext-installed onto <body> before React
        hydrates. suppressHydrationWarning is shallow — it only silences
        mismatches on this element's own attributes, so genuine mismatches
        anywhere inside the tree still surface as errors.
      */}
      <body
        suppressHydrationWarning
        className="relative flex min-h-screen flex-col bg-background text-foreground"
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
        >
          Skip to content
        </a>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <noscript>
          {/* Without JS the intro can't dismiss itself and reveals can't run. */}
          <style>{".fx-intro{display:none !important}.fx-reveal{opacity:1 !important;transform:none !important}"}</style>
        </noscript>

        <Preloader />
        <ScrollProgress />
        <CommandPalette docs={docs} />

        <SiteBackground />

        <Announcement
          enabled={site.announcement.enabled}
          text={site.announcement.text}
          link={site.announcement.link}
          linkLabel={site.announcement.linkLabel}
          notices={site.announcement.notices}
        />
        <SiteHeader
          name={site.name}
          descriptor={site.descriptor}
        />
        <main id="main" className="relative flex-1">{children}</main>
        <SiteFooter
          name={site.name}
          description={site.description}
          motto={site.motto}
          email={site.email}
          social={site.social}
        />
        <Analytics />
      </body>
    </html>
  );
}
