"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export const CASE_SECTIONS: Array<{ id: string; label: string }> = [
  { id: "sec-case", label: "The case" },
  { id: "sec-start", label: "Start here" },
  { id: "sec-evidence", label: "Evidence" },
  { id: "sec-roles", label: "Roles & folders" },
  { id: "sec-downloads", label: "Downloads" },
  { id: "sec-questions", label: "Questions" },
  { id: "sec-plan", label: "Plan" },
  { id: "sec-rules", label: "Rules" },
  { id: "sec-policies", label: "Policies" },
];

/** Sticky section jump bar with scroll-spy for the long case page. */
export function CaseSectionNav() {
  const [active, setActive] = useState(CASE_SECTIONS[0].id);

  useEffect(() => {
    const els = CASE_SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const onScroll = () => {
      let current = CASE_SECTIONS[0].id;
      for (const el of els) {
        if (el.getBoundingClientRect().top <= 180) current = el.id;
      }
      setActive(current);
      const chip = document.querySelector<HTMLElement>(`[data-chip="${current}"]`);
      const bar = chip?.parentElement;
      if (chip && bar) bar.scrollTo({ left: chip.offsetLeft - 24, behavior: "smooth" });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="sticky top-[104px] z-30 -mx-1 rounded-full border border-border-gold/40 bg-[#0b1018]/85 px-2 py-1.5 backdrop-blur-md"
    >
      <div className="flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {CASE_SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            data-chip={s.id}
            className={cn(
              "shrink-0 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition",
              active === s.id ? "bg-accent/15 text-accent-2" : "text-muted hover:text-foreground",
            )}
          >
            {s.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
