import { ArrowDown, ArrowRight, ChevronDown, Download, ExternalLink, FileText, Folder, Lock } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { CaseSectionNav } from "@/components/case-section-nav";
import { CaseExplorer } from "@/components/case-explorer";
import { CASE001_EVROLES, CASE001_EVITEMS } from "@/lib/case001-evidence";
import { CASE001_QMAP } from "@/lib/case001-qmap";
import { CASE001_ROLES } from "@/lib/case001-roles";
import { CopyButton } from "@/components/copy-button";
import { CASE001_DOWNLOADS, CASE001_QUESTIONS } from "@/lib/case001-data";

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

function SectionHead({ id, kicker, title, children }: { id: string; kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <Reveal>
      <span id={id} className="block scroll-mt-52" />
      <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent">{kicker}</p>
      <h2 className="font-display mt-2 text-2xl font-medium text-foreground sm:text-3xl">
        {title}
      </h2>
      {children ? <div className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">{children}</div> : null}
    </Reveal>
  );
}

const card = "rounded-2xl border border-[#d4af5f]/25 bg-[#151922]/50";

/** The full Case File 001 page: an elevated version of the case README. */
export function CaseFileFull() {

  return (
    <Container variant="wide" className="space-y-20 py-8 sm:py-10">
      <CaseSectionNav />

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
        <SectionHead id="sec-case" kicker="The case" title="Who, what, and the task" />
        <Reveal>
          <p className="max-w-3xl text-base leading-relaxed text-muted">
            A manager at a technology company (&lsquo;Iaman Informant&rsquo;) accepted money from a rival company&apos;s employee
            (&lsquo;Spy Conspirator&rsquo;) to leak sensitive technology. He discussed the plan over e-mail, sent sample confidential
            files through personal cloud storage, and finally tried to carry the remaining data out on physical media. He and his
            devices were stopped at the company security checkpoint, and the devices were sent to the digital forensics laboratory.
          </p>
          <div className="mt-6 rounded-2xl border border-border-gold/40 bg-[#0b1018]/60 p-5 sm:p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent">The story in five steps</p>
            <ol className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-5">
              {[
                ["The offer", "A manager accepts money from a rival company's employee to leak sensitive technology."],
                ["The plan", "They discuss it over e-mail."],
                ["The samples", "He sends sample confidential files through personal cloud storage."],
                ["The attempt", "He tries to carry the remaining data out on physical media."],
                ["The stop", "He and his devices are stopped at the security checkpoint and sent to the forensics lab."],
              ].map(([t, d], i, a) => (
                <li key={t} className="relative rounded-xl border border-border/60 bg-[#151922]/60 p-4">
                  <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-1 text-sm font-medium text-foreground">{t}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">{d}</p>
                  {i < a.length - 1 ? <ArrowRight className="absolute -bottom-3 left-1/2 z-10 h-4 w-4 -translate-x-1/2 rotate-90 text-accent md:-right-3 md:bottom-auto md:left-auto md:top-1/2 md:-translate-y-1/2 md:translate-x-0 md:rotate-0" /> : null}
                </li>
              ))}
            </ol>
          </div>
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
        <SectionHead id="sec-start" kicker="Start here" title="Day one, in this order" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            "Read the case, then open your role folder (see the role folders below).",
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
        <SectionHead id="sec-evidence" kicker="Evidence" title="What the team investigates" />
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

      {/* Roles and folders */}
      <section className="space-y-6">
        <SectionHead id="sec-roles" kicker="The 13 roles and their folders" title="One folder per role">
          Every role owns one folder. Click any folder or file in the explorer and its details open beside it: what it is for and what it contains.
        </SectionHead>
        <Reveal>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className={`${card} p-5 sm:p-6`}>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent">How work moves</p>
              <ol className="mt-4 space-y-0">
                {[
                  ["Evidence Custodian", "Downloads from NIST, verifies SHA-1, keeps read-only masters, issues working copies and logs every transfer."],
                  ["The 13 roles", "Analyse their working copies, answer their assigned questions and write their report section."],
                  ["Timeline and Reporting Analyst", "Merges every role's submission into the master timeline and the final report."],
                  ["Lead Forensic Investigator", "Runs the review, resolves conflicts and signs off the final report."],
                  ["60-minute review", "Each role defends its findings against the evidence."],
                ].map(([t, d], i, a) => (
                  <li key={t} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-accent/50 bg-accent/10 font-mono text-xs text-accent-2">{i + 1}</span>
                      {i < a.length - 1 ? <span className="my-1 w-px flex-1 bg-border-gold/40" /> : null}
                    </div>
                    <div className="pb-5">
                      <p className="text-sm font-medium text-foreground">{t}</p>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-muted">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className={`${card} p-5 sm:p-6`}>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent">Official questions by role</p>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">Questions each role works, from its README tasks. Some are shared. The Lead owns the complete answers.</p>
              <ul className="mt-4 space-y-2.5">
                {CASE001_ROLES.filter((r) => CASE001_QMAP[r.n]).map((r) => {
                  const n = CASE001_QMAP[r.n].length;
                  return (
                    <li key={r.n} className="grid grid-cols-[minmax(0,9.5rem)_1fr_1.75rem] items-center gap-3 text-[12px] sm:grid-cols-[minmax(0,12rem)_1fr_1.75rem]">
                      <span className="truncate text-muted"><span className="font-mono text-accent">{r.n}</span> {r.name}</span>
                      <span className="h-2 overflow-hidden rounded-full bg-white/5"><span className="block h-full rounded-full bg-gradient-to-r from-accent/70 to-accent-2" style={{ width: `${Math.max((n / 61) * 100, 3)}%` }} /></span>
                      <span className="text-right font-mono text-foreground">{n}</span>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 text-[12px] text-muted">Roles 02, 03 and 12 have no questions assigned in their README.</p>
            </div>
          </div>
        </Reveal>
        <Reveal>
          <div className={`${card} p-5 sm:p-6`}>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent">Which role needs which evidence</p>
            <p className="mt-2 text-[13px] leading-relaxed text-muted">A filled dot means the role analyses that item. A ring means a reference list only. Each role&apos;s evidence.md shows just its own items.</p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left text-[12px]">
                <thead>
                  <tr className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    <th className="py-2 pr-3 font-medium">Role</th>
                    {Object.keys(CASE001_EVITEMS).map((k) => <th key={k} className="px-2 py-2 text-center font-medium">{k === "pc" ? "PC" : k === "seed" ? "Seeds" : k.toUpperCase().replace("RM", "RM#")}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {CASE001_ROLES.map((r) => {
                    const cfg = CASE001_EVROLES[r.n];
                    return (
                      <tr key={r.n} className="border-t border-border/50">
                        <td className="py-2 pr-3 text-muted"><span className="font-mono text-accent">{r.n}</span> {r.name}</td>
                        {Object.keys(CASE001_EVITEMS).map((k) => {
                          const on = cfg.needs.some((n) => n.item === k);
                          return (
                            <td key={k} className="px-2 py-2 text-center">
                              {on ? (cfg.mode === "download" ? <span className="inline-block h-2.5 w-2.5 rounded-full bg-accent-2" /> : <span className="inline-block h-2.5 w-2.5 rounded-full border border-accent-2" />) : <span className="text-border">·</span>}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
        <Reveal>
          <div className={`${card} p-5 sm:p-6`}>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent">How findings roll into the final report</p>
            <ol className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-4">
              {[
                ["Each role writes a section", "Summary, a findings table, what was not found, and notes for the timeline. Every claim cites an artefact."],
                ["Timeline analyst merges", "Timeline notes from every role go into the master timeline. The same analyst assembles the final report."],
                ["Lead reviews and signs off", "The Lead resolves conflicts, approves the report and the visual summary diagram."],
                ["60-minute review", "Each role defends its findings against the evidence."],
              ].map(([t, d], i, a) => (
                <li key={t} className="relative rounded-xl border border-border/60 bg-[#0b1018]/60 p-4">
                  <span className="font-mono text-xs text-accent">{i + 1}</span>
                  <p className="mt-1 text-sm font-medium text-foreground">{t}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">{d}</p>
                  {i < a.length - 1 ? <ArrowRight className="absolute -bottom-3 left-1/2 z-10 h-4 w-4 -translate-x-1/2 rotate-90 text-accent md:-right-3 md:bottom-auto md:left-auto md:top-1/2 md:-translate-y-1/2 md:translate-x-0 md:rotate-0" /> : null}
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
        <Reveal>
          <CaseExplorer />
        </Reveal>
      </section>

      {/* Downloads */}
      <section className="space-y-6">
        <SectionHead id="sec-downloads" kicker="Official evidence downloads and hashes" title="Verify every file before use">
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
        <SectionHead id="sec-questions" kicker="The official question list" title="61 questions">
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
        <SectionHead id="sec-plan" kicker="Plan and pace" title="Three stages, no calendar">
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
        <SectionHead id="sec-rules" kicker="Ground rules" title="How the team works" />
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
        <SectionHead id="sec-policies" kicker="Company security policies" title="What the suspect violated" />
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
