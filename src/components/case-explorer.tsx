"use client";

import { useRef, useState } from "react";
import { ChevronRight, FileText, Folder, FolderOpen, Lock, ArrowLeft } from "lucide-react";
import { CASE001_ROLES, type Case001Role } from "@/lib/case001-roles";
import { CASE001_FILES } from "@/lib/case001-files";
import { CASE001_QMAP } from "@/lib/case001-qmap";
import { CASE001_QUESTIONS } from "@/lib/case001-data";
import { CASE001_EVFILES, CASE001_EVITEMS, CASE001_EVROLES, type EvFile } from "@/lib/case001-evidence";
import { CaseMd } from "@/components/case-md";

type Sel = { k: "root" } | { k: "assets" } | { k: "rootreadme" } | { k: "role"; n: string } | { k: "file"; n: string; f: string };

const mono = "font-mono text-[10px] uppercase tracking-[0.24em] text-accent";

function fileInfo(f: string, r: Case001Role): { purpose: string; contains: string[]; locked?: boolean } {
  switch (f) {
    case "README.md":
      return {
        purpose: `The role brief. Start here: it says what this role owns, the ${r.tasks.length} tasks to do, and the report section to hand in.`,
        contains: [
          "Mission: why this role exists in the case",
          `Your tasks: ${r.tasks.length} tasks mapped to the official case questions`,
          `Your evidence: ${r.evidence.join(", ")}`,
          "Plan: what to do in each stage, at your own pace",
          "Deliverable: a report section template (Summary, Findings, Not found / limitations, Notes for the timeline)",
        ],
      };
    case "evidence.md":
      return {
        purpose: "Exactly the evidence this role needs, with what it is for, sizes, SHA-1 hashes, NIST download links and the verify steps.",
        contains: [
          "A table of files with size, SHA-1 and the official download link",
          `Covers: ${r.evidence.join(", ")}`,
          "Rule: verify the SHA-1 of every file before any analysis",
          "Option: take a working copy from the Evidence Custodian instead",
        ],
      };
    case "questions.md":
      return {
        purpose: r.n === "01" ? "The question-to-owner map: all 61 official questions and who works each." : `The official case questions this role works: ${(CASE001_QMAP[r.n] ?? []).length} of the 61, taken from the tasks in README.md.`,
        contains: [],
      };
    case "chain-of-custody-log-template.md":
      return {
        purpose: "Log sheet for one evidence item, kept by the Evidence Custodian from download to final return.",
        contains: ["Published SHA-1 and verified SHA-1", "A row for every transfer, issue and return", "Who held the item, when, and why"],
      };
    case "timeline-template.csv":
      return {
        purpose: "The master timeline sheet. Every role adds its events here so the team can see one story.",
        contains: ["datetime_utc", "source_timezone", "event", "source_artefact", "owning_role", "confidence", "notes"],
      };
    case "lead-only-answer-key-and-hints.md":
      return {
        purpose: "Held by the Lead only. It stays closed until the final report and the closing review are done.",
        contains: ["Contents are not shown on this page", "Opened by the Lead after the case closes, to compare the team's findings with NIST's published material"],
        locked: true,
      };
    default:
      return { purpose: "", contains: [] };
  }
}

const filesOf = (r: Case001Role) => {
  if (!CASE001_QMAP[r.n] && r.n !== "01") return r.files;
  const i = r.files.indexOf("evidence.md");
  return [...r.files.slice(0, i + 1), "questions.md", ...r.files.slice(i + 1)];
};

const fmtOf = (n: string) => (n.includes("EnCase") ? "EnCase image (E01)" : n.includes("RAW ISO") ? "RAW ISO + CUE (7z)" : n.includes("DD image") ? "DD image (7z)" : "Single download");

function EvidenceView({ r }: { r: Case001Role }) {
  const cfg = CASE001_EVROLES[r.n];
  const dl = cfg.mode === "download";
  const needed = new Set(cfg.needs.map((x) => x.item));
  const notNeeded = (Object.keys(CASE001_EVITEMS) as (keyof typeof CASE001_EVITEMS)[]).filter((k) => !needed.has(k as never));
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-accent/25 bg-accent/5 p-4 text-sm leading-relaxed text-muted">
        <p className="font-medium text-foreground">{dl ? `You need ${cfg.needs.length} of the 5 evidence items.` : "Reference list. Nothing to download for this role."}</p>
        {cfg.intro ? <p className="mt-1.5">{cfg.intro}</p> : null}
        <p className="mt-1.5">{dl ? "Get your copies from the Evidence Custodian, or download from NIST yourself." : "The Evidence Custodian issues the files."} Everything below is the public NIST CFReDS Data Leakage Case.</p>
      </div>

      {cfg.needs.map((n, i) => {
        const files = CASE001_EVFILES.filter((f) => f.item === n.item);
        const groups: Record<string, EvFile[]> = {};
        files.forEach((f) => (groups[fmtOf(f.name)] ||= []).push(f));
        const opts = Object.keys(groups);
        return (
          <section key={n.item} className="rounded-2xl border border-border/70 bg-[#0b1018]/50">
            <div className="border-b border-border/60 p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-accent/50 bg-accent/10 font-mono text-xs text-accent-2">{i + 1}</span>
                <div className="min-w-0">
                  <p className="font-display text-base text-foreground">{CASE001_EVITEMS[n.item].label}</p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-muted">{CASE001_EVITEMS[n.item].detail}</p>
                </div>
              </div>
              <p className="mt-3 rounded-lg bg-white/5 px-3 py-2 text-[13px] leading-relaxed text-foreground/90"><span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">For your role </span><br className="sm:hidden" />{n.why}</p>
            </div>
            <div className="space-y-4 p-4 sm:p-5">
              {opts.length > 1 ? <p className="text-[12px] text-muted">Pick one option. Each holds the same data.</p> : null}
              {opts.map((o, oi) => (
                <div key={o}>
                  {opts.length > 1 ? <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">Option {String.fromCharCode(65 + oi)} · {o}</p> : null}
                  <div className="overflow-x-auto rounded-xl border border-border/70">
                    <table className="w-full min-w-[620px] border-collapse text-left text-[13px] leading-relaxed">
                      <thead><tr className="bg-white/5 font-mono text-[10px] uppercase tracking-[0.18em] text-accent"><th className="px-3 py-2 font-medium">File</th><th className="px-3 py-2 font-medium">Size</th><th className="px-3 py-2 font-medium">SHA-1</th>{dl ? <th className="px-3 py-2 font-medium">Download</th> : null}</tr></thead>
                      <tbody>
                        {groups[o].map((f) => (
                          <tr key={f.url} className="border-t border-border/50 align-top">
                            <td className="px-3 py-2 text-foreground/90">{f.name}</td>
                            <td className="px-3 py-2 text-muted">{f.size}</td>
                            <td className="px-3 py-2"><code className="whitespace-nowrap rounded bg-white/5 px-1.5 py-0.5 font-mono text-[11px] text-accent-2">{f.sha}</code></td>
                            {dl ? <td className="px-3 py-2"><a href={f.url} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-accent underline decoration-accent/40 underline-offset-2 hover:text-accent-2">Download</a></td> : null}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}

      {notNeeded.length ? (
        <div className="rounded-xl border border-border/60 p-4 text-[13px] leading-relaxed text-muted">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">Not needed for this role</p>
          <p className="mt-2">{notNeeded.map((k) => CASE001_EVITEMS[k].label).join(", ")}. Ask the Evidence Custodian if your work later needs them.</p>
        </div>
      ) : null}

      <div>
        <p className={mono}>Verify before you analyse</p>
        <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
          {["Get the file from the Evidence Custodian, or download it from the NIST link above.", "Compute the SHA-1 of every file and compare it with the value in the table. If one differs, stop and tell the Custodian.", "Work on a copy only. The master stays read-only with the Custodian.", "Record the receipt in the chain-of-custody log."].map((t, i) => (
            <li key={i} className="flex gap-3"><span className="w-5 shrink-0 text-right font-mono text-xs text-accent">{i + 1}</span><span>{t}</span></li>
          ))}
        </ol>
        <p className="mt-4 text-[13px] text-muted">
          Full hash list: <a className="text-accent underline underline-offset-2" href="https://cfreds-archive.nist.gov/data_leakage_case/hash_values.html" target="_blank" rel="noopener noreferrer">NIST hash values</a>
          {needed.has("seed" as never) ? <> · Seed file hashes: <a className="text-accent underline underline-offset-2" href="https://cfreds-archive.nist.gov/data_leakage_case/seed_file_hash_values.tsv" target="_blank" rel="noopener noreferrer">NIST seed hash list</a></> : null}
        </p>
      </div>
    </div>
  );
}

function StageStrip({ raw }: { raw?: string }) {
  const rows = (raw ?? "").split("\n").filter((l) => /^\| Stage \d/.test(l)).map((l) => l.split("|").map((c) => c.trim()).filter(Boolean));
  if (!rows.length) return null;
  return (
    <div>
      <p className={mono}>Your workflow</p>
      <ol className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {rows.map(([st, what], i) => (
          <li key={st} className="relative rounded-xl border border-border/60 bg-[#0b1018]/60 p-3.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">{st}</p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{what}</p>
            {i < rows.length - 1 ? <span className="absolute -bottom-2 left-1/2 z-10 -translate-x-1/2 text-accent sm:-right-2.5 sm:bottom-auto sm:left-auto sm:top-1/2 sm:-translate-y-1/2 sm:translate-x-0"><ChevronRight className="h-4 w-4 rotate-90 sm:rotate-0" /></span> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

function ReadmeJump({ raw }: { raw: string }) {
  const secs = raw.split("\n").filter((l) => l.startsWith("## ")).map((l) => l.slice(3));
  const slug = (t: string) => "rd-" + t.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const short = (t: string) => {
    const x = t.toLowerCase();
    if (x.startsWith("your tasks")) return "Tasks";
    if (x.startsWith("your evidence")) return "Evidence";
    if (x.startsWith("plan")) return "Plan";
    if (x.startsWith("your deliverable")) return "Deliverable";
    if (x.includes("findings")) return "Report section";
    return t;
  };
  return (
    <div className="flex flex-wrap gap-2">
      <span className="self-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Jump to</span>
      {secs.map((t) => (
        <button key={t} type="button" onClick={() => document.getElementById(slug(t))?.scrollIntoView({ behavior: "smooth", block: "start" })} className="rounded-full border border-border px-3 py-1 text-[12px] text-muted hover:border-accent/60 hover:text-accent-2">{short(t)}</button>
      ))}
    </div>
  );
}

function LeadMap({ nav }: { nav: (n: string) => void }) {
  return (
    <div>
      <p className="text-sm leading-relaxed text-muted">
        The Lead owns the complete answers document and keeps the question-to-owner map. This is that map: every one of the 61 official questions and the roles that work it, taken from each role&apos;s README.md tasks.
      </p>
      <ol className="mt-5 divide-y divide-border/50 rounded-xl border border-border/70">
        {CASE001_QUESTIONS.map((t, i) => {
          const q = i + 1;
          const owners = Object.entries(CASE001_QMAP).filter(([, qs]) => qs.includes(q)).map(([n]) => n);
          return (
            <li key={q} className="flex gap-3 p-3 sm:gap-4 sm:p-4">
              <span className="w-9 shrink-0 text-right font-mono text-xs leading-relaxed text-accent">Q{q}</span>
              <span className="min-w-0 text-sm leading-relaxed text-muted">
                {t}
                <span className="mt-2 flex flex-wrap gap-1.5">
                  {owners.map((n) => (
                    <button key={n} type="button" onClick={() => nav(n)} className="rounded-full border border-accent/30 px-2.5 py-0.5 font-mono text-[10px] text-accent hover:text-accent-2">
                      {n} {CASE001_ROLES.find((x) => x.n === n)!.name.split(" ")[0]}
                    </button>
                  ))}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Questions({ r, nav }: { r: Case001Role; nav: (n: string) => void }) {
  const mine = CASE001_QMAP[r.n] ?? [];
  const nameOf = (n: string) => CASE001_ROLES.find((x) => x.n === n)!;
  const others = (q: number) => Object.entries(CASE001_QMAP).filter(([n, qs]) => n !== r.n && qs.includes(q)).map(([n]) => n);
  return (
    <div>
      <p className="text-sm leading-relaxed text-muted">
        {mine.length} of the 61 official questions are worked in this role. They come from the numbered tasks in this folder&apos;s README.md. Where another role works the same question, it is tagged, and the two roles answer it together.
      </p>
      <ol className="mt-5 divide-y divide-border/50 rounded-xl border border-border/70">
        {mine.map((q) => {
          const o = others(q);
          return (
            <li key={q} className="flex gap-3 p-3 sm:gap-4 sm:p-4">
              <span className="w-9 shrink-0 text-right font-mono text-xs leading-relaxed text-accent">Q{q}</span>
              <span className="min-w-0 text-sm leading-relaxed text-muted">
                {CASE001_QUESTIONS[q - 1]}
                {o.length ? (
                  <span className="mt-2 flex flex-wrap gap-1.5">
                    {o.map((n) => (
                      <button key={n} type="button" onClick={() => nav(n)} className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[10px] text-muted hover:border-accent/60 hover:text-accent-2">
                        also {n} {nameOf(n).name.split(" ")[0]}
                      </button>
                    ))}
                  </span>
                ) : null}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function CaseExplorer() {
  const [sel, setSel] = useState<Sel>({ k: "role", n: "01" });
  const [open, setOpen] = useState<Set<string>>(new Set(["01"]));
  const pane = useRef<HTMLDivElement>(null);

  const pick = (s: Sel) => {
    setSel(s);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setTimeout(() => pane.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    }
  };
  const toggle = (n: string) =>
    setOpen((o) => {
      const x = new Set(o);
      x.has(n) ? x.delete(n) : x.add(n);
      return x;
    });
  const openRole = (n: string) => setOpen((o) => new Set(o).add(n));

  const role = "n" in sel ? CASE001_ROLES.find((r) => r.n === sel.n) : undefined;
  const row = (active: boolean) =>
    `flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left transition ${active ? "bg-accent/15 text-accent-2" : "text-muted hover:bg-white/5 hover:text-foreground"}`;

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)]">
      {/* Tree */}
      <div className="rounded-2xl border border-border-gold/40 bg-[#0b1018]/80 p-3 font-mono text-[12.5px] leading-5">
        <div className="mb-2 flex items-center justify-between gap-2 px-1">
          <span className={mono}>Explorer</span>
          <span className="flex gap-1.5 font-sans">
            <button type="button" className="rounded-full border border-border px-2.5 py-1 text-[11px] text-muted hover:text-accent-2" onClick={() => setOpen(new Set(CASE001_ROLES.map((r) => r.n)))}>Expand all</button>
            <button type="button" className="rounded-full border border-border px-2.5 py-1 text-[11px] text-muted hover:text-accent-2" onClick={() => setOpen(new Set())}>Collapse all</button>
          </span>
        </div>
        <div className="max-h-[70vh] overflow-y-auto pr-1" role="tree" aria-label="Case file folders">
          <button type="button" className={row(sel.k === "root")} onClick={() => pick({ k: "root" })}>
            <FolderOpen className="h-4 w-4 shrink-0 text-accent" />Case-File-001/
          </button>
          <div className="ml-3 border-l border-border/60 pl-2">
            <button type="button" className={row(sel.k === "rootreadme")} onClick={() => pick({ k: "rootreadme" })}>
              <FileText className="h-3.5 w-3.5 shrink-0" />README.md
            </button>
            <button type="button" className={row(sel.k === "assets")} onClick={() => pick({ k: "assets" })}>
              <Folder className="h-3.5 w-3.5 shrink-0" />assets/
            </button>
            {CASE001_ROLES.map((r) => {
              const isOpen = open.has(r.n);
              const active = sel.k === "role" && sel.n === r.n;
              return (
                <div key={r.n}>
                  <div className="flex items-center">
                    <button type="button" aria-label={isOpen ? "Collapse" : "Expand"} aria-expanded={isOpen} onClick={() => toggle(r.n)} className="p-1 text-muted hover:text-accent">
                      <ChevronRight className={`h-3.5 w-3.5 transition ${isOpen ? "rotate-90" : ""}`} />
                    </button>
                    <button type="button" className={row(active)} onClick={() => { openRole(r.n); pick({ k: "role", n: r.n }); }}>
                      {isOpen ? <FolderOpen className="h-3.5 w-3.5 shrink-0 text-accent" /> : <Folder className="h-3.5 w-3.5 shrink-0 text-accent" />}
                      <span className="min-w-0 break-words"><span className="text-accent">{r.n}</span> {r.name}</span>
                    </button>
                  </div>
                  {isOpen ? (
                    <div className="ml-6 border-l border-border/60 pl-2">
                      {filesOf(r).map((f) => {
                        const a = sel.k === "file" && sel.n === r.n && sel.f === f;
                        return (
                          <button key={f} type="button" className={row(a)} onClick={() => pick({ k: "file", n: r.n, f })}>
                            {f.startsWith("lead-only") ? <Lock className="h-3.5 w-3.5 shrink-0 text-accent" /> : <FileText className="h-3.5 w-3.5 shrink-0" />}
                            <span className="break-all">{f}</span>
                          </button>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Reader pane */}
      <div ref={pane} className="scroll-mt-52 lg:sticky lg:top-[170px] lg:self-start">
        <div className="max-h-none overflow-hidden rounded-2xl border border-accent/30 bg-[#151922]/70 lg:max-h-[calc(100vh-200px)] lg:overflow-y-auto">
          <div className="space-y-6 p-5 sm:p-7" aria-live="polite" data-reader>
            {sel.k === "root" ? (
              <>
                <Head path="Case-File-001/" kind="Folder" />
                <p className="text-sm leading-relaxed text-muted">The whole case file. One page to read, one folder for each of the 13 team roles, and a logo folder. Pick a role folder on the left to see its tasks and files.</p>
                <div className="space-y-2">
                  <p className={mono}>Inside</p>
                  <Item icon="file" name="README.md" note="The case page you are reading." onClick={() => pick({ k: "rootreadme" })} />
                  <Item icon="folder" name="assets/" note="The FORENSYRA logo." onClick={() => pick({ k: "assets" })} />
                  {CASE001_ROLES.map((r) => (
                    <Item key={r.n} icon="folder" name={r.folder + "/"} note={r.mission.split(". ")[0].replace(/\.$/, "") + "."} onClick={() => { openRole(r.n); pick({ k: "role", n: r.n }); }} />
                  ))}
                </div>
              </>
            ) : sel.k === "rootreadme" ? (
              <>
                <Head path="Case-File-001/README.md" kind="File" />
                <p className="text-sm leading-relaxed text-muted">The case page. It is this page: the case, where to start, the evidence, the 13 roles, official downloads with hashes, the 61 official questions, the plan, the ground rules and the company policies.</p>
              </>
            ) : sel.k === "assets" ? (
              <>
                <Head path="Case-File-001/assets/" kind="Folder" />
                <p className="text-sm leading-relaxed text-muted">Holds the FORENSYRA logo used on the case page. Nothing to analyse here.</p>
              </>
            ) : role && sel.k === "role" ? (
              <>
                <Head path={`Case-File-001/${role.folder}/`} kind="Role folder" />
                <p className="text-sm leading-relaxed text-foreground/90">{role.mission}</p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {[
                    ["Tasks", String(role.tasks.length)],
                    ["Questions", role.n === "01" ? "All 61" : CASE001_QMAP[role.n] ? `${CASE001_QMAP[role.n].length} of 61` : "None assigned"],
                    ["Evidence", CASE001_EVROLES[role.n].mode === "reference" ? "Reference list only" : CASE001_EVROLES[role.n].needs.map((n) => ({ pc: "PC image", rm1: "RM#1 USB", rm2: "RM#2 USB", rm3: "RM#3 CD-R", seed: "Seed files" })[n.item]).join(", ")],
                    ["Files", String(filesOf(role).length)],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-xl border border-border/60 bg-[#0b1018]/60 p-3">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{k}</p>
                      <p className="mt-1 text-sm leading-snug text-foreground">{v}</p>
                    </div>
                  ))}
                </div>
                <div>
                  <p className={mono}>Tasks</p>
                  <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
                    {role.tasks.map((t, i) => (
                      <li key={i} className="flex gap-3"><span className="w-4 shrink-0 text-right font-mono text-xs text-accent">{i + 1}</span><span>{t}</span></li>
                    ))}
                  </ol>
                </div>
                <StageStrip raw={CASE001_FILES[`${role.folder}/README.md`]} />
                <div>
                  <p className={mono}>Files in this folder</p>
                  <p className="mt-2 text-[13px] text-muted">Open a file to read it in full, exactly as it is in the case repository.</p>
                  <div className="mt-3 space-y-2">
                    {filesOf(role).map((f) => (
                      <Item key={f} icon={f.startsWith("lead-only") ? "lock" : "file"} name={f} note={fileInfo(f, role).purpose} onClick={() => pick({ k: "file", n: role.n, f })} />
                    ))}
                  </div>
                </div>
              </>
            ) : role && sel.k === "file" ? (
              (() => {
                const info = fileInfo(sel.f, role);
                return (
                  <>
                    <Head path={`${role.folder}/${sel.f}`} kind={info.locked ? "File (Lead only)" : "File"} />
                    <p className="text-sm leading-relaxed text-foreground/90">{info.purpose}</p>
                    {(() => {
                      const raw = CASE001_FILES[`${role.folder}/${sel.f}`];
                      if (sel.f === "evidence.md" && CASE001_EVROLES[role.n]) {
                        return (
                          <div>
                            <p className={mono}>Evidence for this role</p>
                            <div className="mt-4"><EvidenceView r={role} /></div>
                          </div>
                        );
                      }
                      if (sel.f === "questions.md") {
                        return (
                          <div>
                            <p className={mono}>Questions for this role</p>
                            {/* eslint-disable-next-line react-hooks/refs */}
                            <div className="mt-4">{role.n === "01" ? <LeadMap nav={(n) => { openRole(n); pick({ k: "file", n, f: "questions.md" }); }} /> : <Questions r={role} nav={(n) => { openRole(n); pick({ k: "file", n, f: "questions.md" }); }} />}</div>
                          </div>
                        );
                      }
                      if (!raw) {
                        return (
                          <div>
                            <p className={mono}>About this file</p>
                            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                              {info.contains.map((c) => (
                                <li key={c} className="flex gap-3"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" /><span>{c}</span></li>
                              ))}
                            </ul>
                          </div>
                        );
                      }
                      const nav = (t: string) => {
                        if (t.includes("README.md") && t.startsWith("..")) pick({ k: "rootreadme" });
                        else if (t.startsWith("lead-only")) pick({ k: "file", n: role.n, f: t });
                        else pick({ k: "file", n: role.n, f: t.replace(/^\.\//, "") });
                      };
                      return (
                        <div>
                          <p className={mono}>{sel.f === "README.md" ? "Full README" : "Full file"}</p>
                          <div className="mt-4">
                            {sel.f.endsWith(".csv") ? (
                              <div className="space-y-4">
                                <p className="text-sm text-muted">A CSV sheet with a header row only. The team fills it in as the master timeline. Columns:</p>
                                <div className="overflow-x-auto rounded-xl border border-border/70">
                                  <table className="min-w-max border-collapse text-left"><thead><tr className="bg-white/5">{raw.trim().split(",").map((h) => <th key={h} className="px-3 py-2 font-mono text-[11px] font-medium text-accent">{h}</th>)}</tr></thead></table>
                                </div>
                                <pre className="overflow-x-auto rounded-xl border border-border/70 bg-[#0b1018]/90 p-4 font-mono text-[12px] leading-6 text-foreground/90">{raw.trim()}</pre>
                              </div>
                            ) : (
                              <div className="space-y-6">
                                {sel.f === "README.md" ? <ReadmeJump raw={raw} /> : null}
                                <CaseMd src={raw} nav={nav} />
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })()}
                    <div>
                      <p className={mono}>Other files in this folder</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {filesOf(role).filter((f) => f !== sel.f).map((f) => (
                          <button key={f} type="button" onClick={() => pick({ k: "file", n: role.n, f })} className="break-all rounded-full border border-border px-3 py-1 text-left font-mono text-[11px] text-muted hover:border-accent/60 hover:text-accent-2">{f}</button>
                        ))}
                        <button type="button" onClick={() => pick({ k: "role", n: role.n })} className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 px-3 py-1 font-mono text-[11px] text-accent hover:text-accent-2"><ArrowLeft className="h-3 w-3" />Role folder</button>
                      </div>
                    </div>
                  </>
                );
              })()
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

function Head({ path, kind }: { path: string; kind: string }) {
  return (
    <div>
      <p className={mono}>{kind}</p>
      <p className="mt-2 break-words font-mono text-[13px] leading-6 text-foreground">{path}</p>
    </div>
  );
}

function Item({ icon, name, note, onClick }: { icon: "file" | "folder" | "lock"; name: string; note: string; onClick: () => void }) {
  const I = icon === "folder" ? Folder : icon === "lock" ? Lock : FileText;
  return (
    <button type="button" onClick={onClick} className="flex w-full items-start gap-3 rounded-xl border border-border/60 bg-[#0b1018]/60 p-3 text-left transition hover:border-accent/50">
      <I className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
      <span className="min-w-0">
        <span className="block break-all font-mono text-[12.5px] text-foreground">{name}</span>
        <span className="mt-0.5 block text-[13px] leading-relaxed text-muted">{note}</span>
      </span>
    </button>
  );
}
