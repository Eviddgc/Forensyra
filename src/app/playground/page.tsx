import type { Metadata } from "next";
import { Award, Fingerprint, KeyRound, Layers, Share2, ShieldCheck, Terminal, Trophy } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { HeroSection } from "@/components/heroes/hero-backdrop";
import { TerminalPlayground } from "@/components/terminal-playground";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata("/playground", "DFIR Terminal Playground: Practise Forensics Online | FORENSYRA", "A free simulated DFIR lab: ten story-driven missions, 40 chained clue stages, 26 badges, a leaderboard and a shareable digital badge card. Real SHA-256 in your browser.");

const STATS = [
  { value: "10", label: "missions" },
  { value: "40", label: "chained stages" },
  { value: "5", label: "levels, Easy to Master" },
  { value: "26", label: "badges to earn" },
];

const STEPS = [
  { title: "Open a mission", body: "Type missions, then mission m1. Enter your name to start." },
  { title: "Follow the clues", body: "Read the evidence, use the tools, submit what you find. Each answer unlocks the next file." },
  { title: "Rank up and share", body: "Earn badges, crack the final case and post your digital badge card." },
];

const FEATURES = [
  {
    icon: Layers,
    title: "Follow the trail",
    body: "Every mission is four stages. Each answer unseals the next evidence file, so one clue leads to the next, like a real case.",
  },
  {
    icon: ShieldCheck,
    title: "Answers you cannot peek at",
    body: "Answers are checked on our server and never ship to your browser. No dev-tools shortcuts. You solve it or you do not.",
  },
  {
    icon: Award,
    title: "Badges and ranks",
    body: "Earn 26 badges, from Night Owl to Ghost Hunter, and climb from Rookie Sleuth to Grandmaster. Each one takes several steps.",
  },
  {
    icon: KeyRound,
    title: "Pick up anywhere",
    body: "Get a short resume code with your name. Type it on any phone or laptop tomorrow and continue from the exact stage you left.",
  },
  {
    icon: Trophy,
    title: "Leaderboard and final case",
    body: "Crack all ten missions to open the final case, Glass Harp. Finish it and your score goes on the global leaderboard.",
  },
  {
    icon: Share2,
    title: "A card worth posting",
    body: "Finish and get a digital badge card with your name, rank and score, plus a ready LinkedIn post. Download it as a PNG.",
  },
];

export default function PlaygroundPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terminal playground", path: "/playground" },
        ])}
      />

      <HeroSection variant="playground">
        <Container variant="wide" className="relative z-10 flex min-h-[220px] items-center pb-4 pt-12 sm:min-h-[240px] sm:pt-14">
          <Reveal>
            <div className="flex items-center gap-3">
              <Terminal className="h-5 w-5 text-accent" />
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-accent">
                Playground
              </p>
            </div>
            <h1 className="font-display mt-4 max-w-3xl text-4xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Crack the case. <span className="text-accent-2">Earn the badge.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">
              A simulated forensic lab in your browser: 35+ commands, ten story-driven
              missions, 26 badges and a leaderboard. Type <code>help</code> to begin,
              or take the tour.
            </p>
          </Reveal>
        </Container>
      </HeroSection>

      <Container variant="wide" className="pb-8 sm:pb-10">
        <Reveal>
          <TerminalPlayground />
        </Reveal>

        <ol className="mt-8 grid gap-3 sm:grid-cols-3" aria-label="How it works">
          {STEPS.map((step, index) => (
            <li key={step.title} className="flex items-start gap-3 rounded-2xl border border-border bg-surface/30 p-4">
              <span className="font-display flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent/60 text-sm text-accent-2">{index + 1}</span>
              <span>
                <span className="font-display block text-sm font-semibold text-foreground">{step.title}</span>
                <span className="mt-1 block text-[13px] leading-relaxed text-muted">{step.body}</span>
              </span>
            </li>
          ))}
        </ol>

        <section className="mt-14" aria-labelledby="inside-case">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-accent">Can you ?</p>
            <h2 id="inside-case" className="font-display mt-3 max-w-2xl text-3xl font-medium leading-tight tracking-tight text-foreground sm:text-4xl">
              A real investigation, <span className="text-accent-2">one clue at a time</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Logs, phones, USB drives, memory, the cloud and a picture with a secret. Learn the way analysts work, then prove it.
            </p>
          </Reveal>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {STATS.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 60}>
                <div className="rounded-2xl border border-border-gold/50 bg-surface/40 px-4 py-4 text-center">
                  <p className="font-display text-3xl font-semibold text-accent-2 sm:text-4xl">{stat.value}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((item, index) => (
              <Reveal key={item.title} delay={index * 60}>
                <div className="h-full rounded-2xl border border-border bg-surface/40 p-5 transition-colors hover:border-border-gold/60">
                  <item.icon className="h-5 w-5 text-accent" aria-hidden="true" />
                  <p className="font-display mt-3 text-base font-semibold text-foreground">{item.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-4 flex items-start gap-4 rounded-2xl border border-border-gold/50 bg-gradient-to-br from-accent/10 to-transparent p-5">
              <Fingerprint className="mt-0.5 h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="font-display text-base font-semibold text-foreground">Honest about your data</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Everything in the case is simulated: the files, people and events are made up for training, and nothing connects to a real system. The <code>hash</code> command runs in your browser (a genuine SHA-256 via Web Crypto), so what you type into it is never sent to us. What we do save: the nickname you choose, your mission progress and your score, so you can resume on any device with your code (kept for 90 days). Answers you submit are checked on our server. The leaderboard is public and shows nickname and score only, so use a nickname, not your real name or anything private.
                </p>
              </div>
            </div>
          </Reveal>
        </section>
      </Container>
    </>
  );
}
