import { ArrowDown, ArrowRight, ChevronDown, Download, ExternalLink, FileText, Folder, Lock } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { CopyButton } from "@/components/copy-button";
import { CASE001_DOWNLOADS, CASE001_QUESTIONS } from "@/lib/case001-data";

type Role = { n: string; name: string; folder: string; files: string[]; drives: boolean };

const ROLES: Role[] = [
  { n: "01", name: "Lead Forensic Investigator", folder: "01 - Lead Forensic Investigator", files: ["README.md", "evidence.md", "lead-only-answer-key-and-hints.md"], drives: true },
  { n: "02", name: "Coordinator & Operations Coordinator", folder: "02 - Coordinator & Operations Coordinator", files: ["README.md", "evidence.md"], drives: true },
  { n: "03", name: "Legal & Digital Evidence Advisor", folder: "03 - Legal & Digital Evidence Advisor", files: ["README.md", "evidence.md"], drives: true },
  { n: "04", name: "Evidence Custodian & Chain-of-Custody Lead", folder: "04 - Evidence Custodian & Chain-of-Custody Lead", files: ["README.md", "evidence.md", "chain-of-custody-log-template.md"], drives: true },
  { n: "05", name: "Endpoint Forensics Analyst", folder: "05 - Endpoint Forensics Analyst", files: ["README.md", "evidence.md"], drives: true },
  { n: "06", name: "Network Forensics Analyst", folder: "06 - Network Forensics Analyst", files: ["README.md", "evidence.md"], drives: false },
  { n: "07", name: "Memory & Malware Analysis Analyst", folder: "07 - Memory & Malware Analysis Analyst", files: ["README.md", "evidence.md"], drives: false },
  { n: "08", name: "Threat Intelligence & OSINT Analyst", folder: "08 - Threat Intelligence & OSINT Analyst", files: ["README.md", "evidence.md"], drives: true },
  { n: "09", name: "Timeline & Forensic Reporting Analyst", folder: "09 - Timeline & Forensic Reporting Analyst", files: ["README.md", "evidence.md", "timeline-template.csv"], drives: true },
  { n: "10", name: "Cloud Forensics Analyst", folder: "10 - Cloud Forensics Analyst", files: ["README.md", "evidence.md"], drives: false },
  { n: "11", name: "Multimedia Forensics Analyst", folder: "11 - Multimedia Forensics Analyst", files: ["README.md", "evidence.md"], drives: false },
  { n: "12", name: "AI Forensics & AI Security Analyst", folder: "12 - AI Forensics & AI Security Analyst", files: ["README.md", "evidence.md"], drives: false },
  { n: "13", name: "Mobile Device Forensics Analyst", folder: "13 - Mobile Device Forensics Analyst", files: ["README.md", "evidence.md"], drives: false },
];

const EVIDENCE = [
  { tag: "PC", title: "Personal computer", detail: "Windows 7 Ultimate SP1 virtual machine, NTFS, 20 GB HDD, 2 GB RAM, IP 10.11.11.129. Acquired with FTK Imager / EnCase." },
  { tag: "RM#1", title: "Removable media 1", detail: "USB stick, 4 GB, exFAT. The company's authorized confidential-file USB." },
  { tag: "RM#2", title: "Removable media 2", detail: "USB stick, 4 GB, FAT32. The suspect's media, seized at the checkpoint." },
  { tag: "RM#3", title: "Removable media 3", detail: "CD-R, 700 MB, UDF. The suspect's media, seized at the checkpoint." },
  { tag: "Seeds", title: "Seed files", detail: "The confidential files stored on RM#1 and the company network drive (base files from the Govdocs1 corpus)." },
];

const STAGES = [
  { stage: "Stage 1", focus: "Acquisition, hashing, chain of custody; endpoint and media deep-dives begin", output: "Verified evidence store; each role's artefact notes" },
  { stage: "Stage 2", focus: "Cross-artefact correlation: e-mail + cloud + USB + CD; deleted-data recovery; anti-forensics", output: "Role finding reports (template in each folder)" },
  { stage: "Stage 3", focus: "Master timeline, visual summary, final report, 60-minute review where every role defends its findings", output: "Final case report + timeline + diagram" },
];

const TIMELINE = [
  { t: "Onboarding", d: "Case briefing and task assignment" },
  { t: "Stage 1", d: "Acquisition, hashing, endpoint analysis" },
  { t: "Stage 2", d: "Cross-artefact correlation" },
  { t: "Stage 3", d: "Timeline, report, review" },
  { t: "Closing review", d: "60 minutes: each role defends its findings" },
];

const FLOW = [
  "NIST CFReDS download",
  "Custodian verifies SHA-1",
  "Read-only master",
  "Working copy",
  "Analyst",
  "Custody log",
];

const RULES = [
  "Work on copies only; masters stay read-only with the Evidence Custodian.",
  "Every claim in a report cites an artefact, a timestamp and a method. No artefact, no claim.",
  "Never invent evidence. If the data doesn't show it, the report says \"not found\".",
  "AI assistance is allowed for triage and drafting (see the AI Forensics role policy). A human verifies every output against the raw evidence before it enters a report.",
  "The people in this scenario are fictional; the techniques are real. Treat the evidence as if it were real.",
];

const POLICIES = [
  "Confidential electronic files must be stored only on authorized external storage devices and secured network drives.",
  "Confidential paper documents and electronic files may be accessed only within 10:00-16:00 with appropriate permissions.",
  "Non-authorized electronic devices (laptops, portable storage, smart devices) cannot be carried into the company.",
  "All employees must pass through the Security Checkpoint system.",
  "All storage devices (HDD, SSD, USB memory stick, CD/DVD) are forbidden under the Security Checkpoint rules.",
];

function SectionHead({ kicker, title, children }: { kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <Reveal>
      <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent">{kicker}</p>
      <h2 id={kicker.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="font-display mt-2 scroll-mt-28 text-2xl font-medium text-foreground sm:text-3xl">
        {title}
      </h2>
      {children ? <div className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">{children}</div> : null}
    </Reveal>
  );
}

const card = "rounded-2xl border border-[#d4af5f]/25 bg-[#151922]/50";

function RoleCard({ r }: { r: Role }) {
  return (
    <div className={`${card} flex min-w-0 items-start gap-4 overflow-hidden p-5`}>
      <span className="font-mono text-sm text-accent">{r.n}</span>
      <div className="min-w-0">
        <p className="font-display text-base leading-snug text-foreground">{r.name}</p>
        <p className="mt-1 truncate font-mono text-[11px] text-muted">{r.folder}/</p>
      </div>
    </div>
  );
}

/** The full Case File 001 page: an elevated version of the case README. */
export function CaseFileFull() {
  const drives = ROLES.filter((r) => r.drives);
  const supports = ROLES.filter((r) => !r.drives);

  return (
    <Container variant="wide" className="space-y-20 overflow-x-hidden py-12 sm:py-16">
      {/* Case header */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <Reveal>
          <div className="h-full rounded-2xl border border-border-gold/40 bg-[#0b1018]/80 p-6 font-mono text-[13px] leading-7 sm:p-8">
            <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-muted">Case header</p>
            <p><span className="inline-block w-24 text-accent">CASE</span><span className="text-foreground">001 / INSIDER DATA LEAKAGE</span></p>
            <p><span className="inline-block w-24 text-accent">SOURCE</span><span className="text-foreground">NIST CFReDS Data Leakage Case (public training dataset)</span></p>
            <p><span className="inline-block w-24 text-accent">STATUS</span><span className="text-foreground">Active · self-paced · quality first</span></p>
            <p><span className="inline-block w-24 text-accent">RULE</span><span className="text-accent-2">No artefact, no claim.</span></p>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div className={`${card} h-full p-6 sm:p-8`}>
            <div className="grid grid-cols-2 gap-5 text-sm">
              <div><p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">Case</p><p className="mt-1 text-foreground">Insider data leakage</p></div>
              <div><p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">Team</p><p className="mt-1 text-foreground">13 roles, one final report</p></div>
              <div><p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">Evidence</p><p className="mt-1 text-foreground">Windows 7 PC, 2 USB drives, 1 CD-R (about 6 GB, public)</p></div>
              <div><p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">Pace</p><p className="mt-1 text-foreground">Self-paced, quality first</p></div>
            </div>
            <p className="mt-6 border-t border-border/70 pt-4 text-xs text-muted">
              Status: active · self-paced · simulation using public NIST evidence.
            </p>
          </div>
        </Reveal>
      </section>

      {/* The case */}
      <section className="space-y-6">
        <SectionHead kicker="The case" title="Who, what, and the task" />
        <Reveal>
          <p className="max-w-3xl text-base leading-relaxed text-muted">
            A manager at a technology company (&lsquo;Iaman Informant&rsquo;) accepted money from a rival company&apos;s employee
            (&lsquo;Spy Conspirator&rsquo;) to leak sensitive technology. He discussed the plan over e-mail, sent sample confidential
            files through personal cloud storage, and finally tried to carry the remaining data out on physical media. He and his
            devices were stopped at the company security checkpoint, and the devices were sent to the digital forensics laboratory.
          </p>
          <div className="mt-6 max-w-3xl rounded-2xl border border-accent/40 bg-accent/10 p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-accent">The task</p>
            <p className="font-display mt-2 text-lg leading-snug text-foreground">
              Find any evidence of the data leakage, and any data generated from the suspect&apos;s electronic devices.
            </p>
          </div>
          <a
            href="https://cfreds.nist.gov/all/NIST/DataLeakageCase"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm text-accent-2 underline-offset-4 hover:underline"
          >
            Full official scenario, target system details, practice points and question list
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </Reveal>
      </section>

      {/* Start here */}
      <section className="space-y-6">
        <SectionHead kicker="Start here" title="Day one, in this order" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            "Read the case, then open your role folder (see the folder structure below).",
            "Get your evidence through the Evidence Custodian. Verify the SHA-1 against the table below before you analyse anything, then log it.",
            "Work on copies only. Post your first notes in your role folder before Stage 2 begins.",
          ].map((t, i) => (
            <Reveal key={i} delay={i * 70}>
              <div className={`${card} h-full p-6`}>
                <span className="font-display text-4xl text-accent/60">{i + 1}</span>
                <p className="mt-3 text-sm leading-relaxed text-muted">{t}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Evidence */}
      <section className="space-y-6">
        <SectionHead kicker="Evidence" title="What the team investigates" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EVIDENCE.map((e, i) => (
            <Reveal key={e.tag} delay={i * 50}>
              <div className={`${card} h-full p-5`}>
                <span className="inline-flex rounded-full border border-[#d4af5f]/40 bg-[#d4af5f]/10 px-2.5 py-0.5 font-mono text-[11px] tracking-[0.1em] text-[#ecd49b]">{e.tag}</span>
                <p className="font-display mt-3 text-lg text-foreground">{e.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{e.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="max-w-3xl rounded-2xl border border-border bg-surface/40 p-5 text-sm leading-relaxed text-muted">
            <strong className="text-foreground">No network capture, RAM dump or mobile phone exists in this case.</strong> The Network,
            Memory, Cloud, Multimedia, AI and Mobile roles run as supporting roles, working the artefacts that do exist and documenting
            what their specialty would add in a live case.
          </p>
        </Reveal>
      </section>

      {/* Roles */}
      <section className="space-y-6">
        <SectionHead kicker="The 13 roles" title="Who does what">
          Each role owns one folder with a README (mission, tasks mapped to the official case questions, stage plan, deliverables) and
          an evidence manifest (exact official download links and SHA-1 hashes for the images that role needs).
        </SectionHead>
        <Reveal>
          <h3 className="font-display text-lg text-foreground">Roles that drive the case</h3>
          <p className="mt-1 text-sm text-muted">The evidence is disk and removable media, so these seven carry the investigation.</p>
        </Reveal>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {drives.map((r) => <RoleCard key={r.n} r={r} />)}
        </div>
        <Reveal>
          <h3 className="font-display pt-4 text-lg text-foreground">Supporting roles</h3>
          <p className="mt-1 text-sm text-muted">Each works the artefacts that exist on the disk and says what its specialty would add in a live case.</p>
        </Reveal>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {supports.map((r) => <RoleCard key={r.n} r={r} />)}
        </div>
      </section>

      {/* Folder structure */}
      <section className="space-y-6">
        <SectionHead kicker="Folder structure" title="How the case file is organised">
          One folder per role, thirteen in all. Each holds the role README and its evidence manifest. A few add a template.
        </SectionHead>
        <Reveal>
          <div className="overflow-x-auto rounded-2xl border border-border-gold/40 bg-[#0b1018]/80 p-5 font-mono text-[12.5px] leading-6 sm:p-7">
            <p className="flex items-center gap-2 text-foreground"><Folder className="h-4 w-4 text-accent" />Case-File-001/</p>
            <ul className="mt-1 border-l border-border/70 pl-4">
              <li className="flex items-center gap-2 text-muted"><FileText className="h-3.5 w-3.5" />README.md</li>
              <li className="flex items-center gap-2 text-muted"><Folder className="h-3.5 w-3.5" />assets/</li>
              {ROLES.map((r) => (
                <li key={r.n} className="mt-2">
                  <p className="flex items-center gap-2 whitespace-nowrap text-foreground">
                    <Folder className="h-4 w-4 text-accent" />
                    {r.folder}/
                    <span className={`rounded-full border px-2 py-px text-[9px] uppercase tracking-[0.16em] ${r.drives ? "border-accent/40 text-accent-2" : "border-border text-muted"}`}>
                      {r.drives ? "drives" : "supporting"}
                    </span>
                  </p>
                  <ul className="ml-2 border-l border-border/50 pl-4">
                    {r.files.map((f) => (
                      <li key={f} className="flex items-center gap-2 whitespace-nowrap text-muted">
                        {f.startsWith("lead-only") ? <Lock className="h-3.5 w-3.5 text-accent" /> : <FileText className="h-3.5 w-3.5" />}
                        {f}
                        {f.startsWith("lead-only") ? <span className="text-[9px] uppercase tracking-[0.16em] text-accent">Lead only</span> : null}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Downloads */}
      <section className="space-y-6">
        <SectionHead kicker="Official evidence downloads and hashes" title="Verify every file before use">
          Evidence images are not hosted on this site. Download them from the official NIST source and verify every file&apos;s SHA-1
          before use. The Evidence Custodian logs each verification in the chain-of-custody records.
        </SectionHead>
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-border-gold/40 bg-surface/40">
            <div className="hidden grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,2.4fr)_auto] gap-4 border-b border-border/70 bg-background/40 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted lg:grid">
              <span>File</span><span>Size</span><span>SHA-1</span><span>Download</span>
            </div>
            <ul className="divide-y divide-border/60">
              {CASE001_DOWNLOADS.map((d) => (
                <li key={d.sha1} className="grid gap-2 px-5 py-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,2.4fr)_auto] lg:items-center lg:gap-4">
                  <span className="text-sm text-foreground">{d.file}</span>
                  <span className="text-xs text-muted">{d.size}</span>
                  <span className="flex items-center gap-2">
                    <code className="min-w-0 break-all font-mono text-[11px] text-accent-2">{d.sha1}</code>
                    <CopyButton value={d.sha1} label="Copy SHA-1" />
                  </span>
                  <a
                    href={d.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-accent-2 hover:underline"
                  >
                    <Download className="h-3.5 w-3.5" />
                    download
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-4 text-sm text-muted">
            Full hash list:{" "}
            <a className="text-accent-2 hover:underline" href="https://cfreds-archive.nist.gov/data_leakage_case/hash_values.html" target="_blank" rel="noopener noreferrer">NIST hash values</a>
            {" · "}
            <a className="text-accent-2 hover:underline" href="https://cfreds-archive.nist.gov/data_leakage_case/seed_file_hash_values.tsv" target="_blank" rel="noopener noreferrer">Seed file hashes (TSV)</a>
          </p>
        </Reveal>
      </section>

      {/* Questions */}
      <section className="space-y-6">
        <SectionHead kicker="The official question list" title="61 questions">
          These are the case questions published with the dataset. Roles answer the subset assigned in their folder README; the Lead
          owns the complete answers document. NIST&apos;s published hints and the official answer key are held by the Lead only, so the
          team works from the evidence first.
        </SectionHead>
        <Reveal>
          <details className="group rounded-2xl border border-border-gold/40 bg-surface/40">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
              Show all 61 questions
              <ChevronDown className="h-4 w-4 transition group-open:rotate-180" />
            </summary>
            <ol className="divide-y divide-border/50 border-t border-border/70">
              {CASE001_QUESTIONS.map((q, i) => (
                <li key={i} className="flex gap-4 px-5 py-3 text-sm leading-relaxed text-muted">
                  <span className="w-7 shrink-0 text-right font-mono text-xs text-accent">{i + 1}</span>
                  <span>{q}</span>
                </li>
              ))}
            </ol>
          </details>
        </Reveal>
      </section>

      {/* Plan and pace */}
      <section className="space-y-8">
        <SectionHead kicker="Plan and pace" title="Three stages, no calendar">
          The case is self-paced. There are no fixed dates and no deadlines: the team works at its own pace and quality comes first.
          The stages set the order of work, not a calendar.
        </SectionHead>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {STAGES.map((s, i) => (
            <Reveal key={s.stage} delay={i * 70}>
              <div className={`${card} h-full p-6`}>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">{s.stage}</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground">{s.focus}</p>
                <p className="mt-4 border-t border-border/60 pt-3 text-xs leading-relaxed text-muted">
                  <span className="font-mono uppercase tracking-[0.18em] text-accent-2">Output </span>{s.output}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent">Stage timeline</p>
          <ol className="relative mt-5 grid gap-6 md:grid-cols-5 md:gap-3">
            <span aria-hidden="true" className="absolute left-[7px] top-2 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-accent/60 to-transparent max-md:block md:left-0 md:right-0 md:top-[7px] md:h-px md:w-full md:bg-gradient-to-r" />
            {TIMELINE.map((t) => (
              <li key={t.t} className="relative pl-7 md:pl-0 md:pt-7">
                <span className="absolute left-0 top-1 h-3.5 w-3.5 rounded-full border-2 border-accent bg-background md:top-0" />
                <p className="font-display text-base text-foreground">{t.t}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{t.d}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent">How evidence moves</p>
          <p className="mt-1 text-sm text-muted">Every hop is logged.</p>
          <ol className="mt-5 flex flex-col items-stretch gap-2 md:flex-row md:items-center md:gap-0">
            {FLOW.map((f, i) => (
              <li key={f} className="flex flex-col items-center md:flex-1 md:flex-row">
                <span className={`w-full rounded-xl border px-4 py-3 text-center text-sm md:flex-1 ${i === FLOW.length - 1 ? "border-accent/60 bg-accent/10 text-accent-2" : "border-[#d4af5f]/30 bg-[#151922]/60 text-foreground"}`}>
                  {f}
                </span>
                {i < FLOW.length - 1 ? (
                  <>
                    <ArrowRight className="mx-2 hidden h-4 w-4 shrink-0 text-accent md:block" />
                    <ArrowDown className="my-1 h-4 w-4 text-accent md:hidden" />
                  </>
                ) : null}
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* Ground rules */}
      <section className="space-y-6">
        <SectionHead kicker="Ground rules" title="How the team works" />
        <ol className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {RULES.map((r, i) => (
            <Reveal key={i} delay={i * 50}>
              <li className={`${card} flex gap-4 p-5 text-sm leading-relaxed text-muted`}>
                <span className="font-display text-2xl text-accent/70">{i + 1}</span>
                <span>{r}</span>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Policies */}
      <section className="space-y-6">
        <SectionHead kicker="Company security policies" title="What the suspect violated" />
        <Reveal>
          <ol className="max-w-3xl space-y-2 text-sm leading-relaxed text-muted">
            {POLICIES.map((p, i) => (
              <li key={i} className="flex gap-3"><span className="font-mono text-accent">{i + 1}.</span>{p}</li>
            ))}
          </ol>
          <p className="mt-10 border-t border-border/60 pt-5 text-xs text-muted">
            Dataset: NIST CFReDS (Computer Forensics Reference Data Sets), Data Leakage Case, cfreds.nist.gov.
          </p>
        </Reveal>
      </section>
    </Container>
  );
}
