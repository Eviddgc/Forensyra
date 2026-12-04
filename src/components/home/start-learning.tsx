import Link from "next/link";
import { Container } from "@/components/container";

/** Crawlable, human-useful entry points to the beginner guides. */
const GUIDES = [
  { href: "/writeups/digital-forensics-for-students-india", title: "Digital forensics for students in India", text: "What it is, the skills to build first, and a simple first month." },
  { href: "/writeups/dfir-career-roadmap-india", title: "DFIR career roadmap for India", text: "Eight steps from fundamentals to specialising." },
  { href: "/writeups/digital-forensics-tools-for-beginners", title: "Digital forensics tools for beginners", text: "A free starter kit, one tool per job." },
  { href: "/writeups/incident-response-learning-resources", title: "Incident response learning resources", text: "Phases, log sources and free practice material." },
  { href: "/writeups/evidence-handling-mock-investigation", title: "Evidence handling mock investigation", text: "How our legal mock cases run, step by step." },
  { href: "/writeups/disk-imaging-and-write-blockers-explained", title: "Disk imaging and write blockers", text: "Why the original is protected and how hashes prove a copy." },
  { href: "/writeups/setting-up-a-safe-dfir-practice-lab", title: "Set up a safe practice lab", text: "A home DFIR lab with legal practice material." },
  { href: "/writeups/dfir-glossary-for-beginners", title: "DFIR glossary for beginners", text: "Key terms in plain English." },
  { href: "/writeups/digital-forensics-vs-cybersecurity-vs-incident-response", title: "Forensics vs cybersecurity vs IR", text: "What each field does and how they fit together." },
  { href: "/writeups/how-to-join-a-student-dfir-community", title: "Join a student DFIR community", text: "What to look for and how to contribute from day one." },
  { href: "/projects", title: "Cyber forensics case studies", text: "Browse the FORENSYRA case files." },
];

export function StartLearning() {
  return (
    <section aria-labelledby="start-learning" className="py-6 sm:py-8">
      <Container>
        <p className="fx-eyebrow text-accent-ink">Start Learning</p>
        <h2 id="start-learning" className="font-display mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Digital forensics for students, step by step
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
          FORENSYRA is a student DFIR collective. These free guides help beginners in India start digital forensics and incident response.
        </p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((g) => (
            <li key={g.href} className="rounded-2xl border border-border bg-surface/40 p-5">
              <Link href={g.href} className="text-base font-semibold text-foreground transition hover:text-accent">
                {g.title}
              </Link>
              <p className="mt-1 text-sm text-muted">{g.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
