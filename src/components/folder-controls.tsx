"use client";

/** Expand or collapse every role folder on the page. */
export function FolderControls() {
  const set = (open: boolean) =>
    document.querySelectorAll<HTMLDetailsElement>("details[data-role-folder]").forEach((d) => (d.open = open));
  const cls =
    "rounded-full border border-border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted transition hover:border-accent/60 hover:text-accent-2";
  return (
    <div className="flex gap-2">
      <button type="button" onClick={() => set(true)} className={cls}>Expand all</button>
      <button type="button" onClick={() => set(false)} className={cls}>Collapse all</button>
    </div>
  );
}
