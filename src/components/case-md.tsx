import { Fragment, type ReactNode } from "react";

type Nav = (target: string) => void;

function inline(text: string, nav: Nav, key = "i"): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*\s][^*]*\*|\[[^\]]+\]\([^)]+\)|https?:\/\/[^\s)]+)/g;
  let last = 0, m: RegExpExecArray | null, n = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const t = m[0], k = `${key}${n++}`;
    if (t.startsWith("`")) out.push(<code key={k} className="break-all rounded bg-white/5 px-1.5 py-0.5 font-mono text-[0.85em] text-accent-2">{t.slice(1, -1)}</code>);
    else if (t.startsWith("*") && !t.startsWith("**")) out.push(<em key={k} className="italic text-muted">{inline(t.slice(1, -1), nav, k)}</em>);
    else if (t.startsWith("**")) out.push(<strong key={k} className="font-semibold text-foreground">{inline(t.slice(2, -2), nav, k)}</strong>);
    else if (t.startsWith("[")) {
      const [, label, href] = /\[([^\]]+)\]\(([^)]+)\)/.exec(t)!;
      if (/^https?:/.test(href)) out.push(<a key={k} href={href} target="_blank" rel="noopener noreferrer" className="text-accent underline decoration-accent/40 underline-offset-2 hover:text-accent-2">{label}</a>);
      else out.push(<button key={k} type="button" onClick={() => nav(href)} className="text-accent underline decoration-accent/40 underline-offset-2 hover:text-accent-2">{label.replace(/`/g, "")}</button>);
    } else out.push(<a key={k} href={t} target="_blank" rel="noopener noreferrer" className="break-all text-accent underline decoration-accent/40 underline-offset-2 hover:text-accent-2">{t}</a>);
    last = m.index + t.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const cells = (l: string) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

/** Small renderer for the case repo's markdown (headings, quotes, lists, tables, code). */
export function CaseMd({ src, nav }: { src: string; nav: Nav }) {
  const lines = src.replace(/\r/g, "").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0, b = 0;
  while (i < lines.length) {
    const l = lines[i];
    const k = `b${b++}`;
    if (!l.trim()) { i++; continue; }
    if (l.startsWith("```")) {
      const code: string[] = []; i++;
      while (i < lines.length && !lines[i].startsWith("```")) code.push(lines[i++]);
      i++;
      blocks.push(<pre key={k} className="overflow-x-auto rounded-xl border border-border/70 bg-[#0b1018]/90 p-4 font-mono text-[12px] leading-6 text-foreground/90">{code.join("\n")}</pre>);
    } else if (/^#{1,4} /.test(l)) {
      const lvl = /^#+/.exec(l)![0].length, txt = l.replace(/^#+ /, "");
      if (lvl === 1) blocks.push(<h3 key={k} className="font-display text-xl leading-snug text-foreground sm:text-2xl">{inline(txt, nav, k)}</h3>);
      else if (lvl === 2) blocks.push(<h4 key={k} id={"rd-" + txt.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="mt-2 scroll-mt-4 border-t border-border/60 pt-6 font-mono text-[11px] uppercase tracking-[0.24em] text-accent">{inline(txt, nav, k)}</h4>);
      else blocks.push(<h5 key={k} className="font-display text-base text-foreground">{inline(txt, nav, k)}</h5>);
      i++;
    } else if (l.startsWith(">")) {
      const q: string[] = [];
      while (i < lines.length && lines[i].startsWith(">")) q.push(lines[i++].replace(/^>\s?/, ""));
      blocks.push(<div key={k} className="rounded-xl border border-accent/25 bg-accent/5 px-4 py-3 text-[13px] leading-relaxed text-muted">{inline(q.join(" "), nav, k)}</div>);
    } else if (l.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("|")) rows.push(cells(lines[i++]));
      const head = rows[0], body = rows.slice(2);
      blocks.push(
        <div key={k} className="overflow-x-auto rounded-xl border border-border/70">
          <table className="w-full min-w-[680px] border-collapse text-left text-[13px] leading-relaxed">
            <thead><tr className="bg-white/5">{head.map((h, j) => <th key={j} className="whitespace-nowrap px-3 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-accent">{inline(h, nav, `${k}h${j}`)}</th>)}</tr></thead>
            <tbody>{body.map((r, ri) => <tr key={ri} className="border-t border-border/50 align-top">{r.map((c, j) => <td key={j} className="px-3 py-2 text-muted [&_code]:whitespace-nowrap [&_code]:break-normal">{inline(c, nav, `${k}${ri}-${j}`)}</td>)}</tr>)}</tbody>
          </table>
        </div>,
      );
    } else if (/^\d+\. /.test(l)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) items.push(lines[i++].replace(/^\d+\. /, ""));
      blocks.push(<ol key={k} className="space-y-3 text-sm leading-relaxed text-muted">{items.map((t, j) => <li key={j} className="flex gap-3"><span className="w-5 shrink-0 text-right font-mono text-xs text-accent">{j + 1}</span><span>{inline(t, nav, `${k}${j}`)}</span></li>)}</ol>);
    } else if (/^[-*] /.test(l)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*] /.test(lines[i])) items.push(lines[i++].replace(/^[-*] /, ""));
      blocks.push(<ul key={k} className="space-y-2 text-sm leading-relaxed text-muted">{items.map((t, j) => <li key={j} className="flex gap-3"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" /><span className="min-w-0 break-words">{inline(t, nav, `${k}${j}`)}</span></li>)}</ul>);
    } else {
      const p: string[] = [];
      while (i < lines.length && lines[i].trim() && !/^(```|#|>|\||\d+\. |[-*] )/.test(lines[i])) p.push(lines[i++]);
      blocks.push(<div key={k} className="space-y-1 text-sm leading-relaxed text-muted">{p.map((t, j) => <p key={j}>{inline(t, nav, `${k}${j}`)}</p>)}</div>);
    }
  }
  return <div className="space-y-5">{blocks.map((x, j) => <Fragment key={j}>{x}</Fragment>)}</div>;
}
