"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Hero EVID DGC medallion: the ED mark flips like a coin on hover (desktop)
 * or tap / keyboard (mobile, no hover) and expands into a gold-glass card
 * revealing the full EVID-DGC logo. Purely decorative; the LinkedIn link
 * lives on the signature text next to it.
 */
export function EvidMarkFlip() {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={flipped}
      aria-label="Reveal the full EVID DGC logo"
      title="Reveal the full EVID DGC logo"
      onClick={() => setFlipped((f) => !f)}
      className={cn("evid-flip", flipped && "is-flipped")}
    >
      <span aria-hidden="true" className="evid-flip-pad" />
      <span aria-hidden="true" className="evid-flip-glow" />
      <span className="evid-flip-inner">
        <span className="evid-flip-face evid-flip-front">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(214,176,104,0.34),rgba(214,176,104,0.07)_62%,transparent_72%)] transition group-hover:scale-110"
          />
          <span aria-hidden="true" className="absolute inset-0 rounded-full border border-accent/40" />
          <span aria-hidden="true" className="absolute inset-[6px] rounded-full border border-accent/15" />
          <Image
            src="/evid-dgc-mark.png"
            alt=""
            width={256}
            height={256}
            sizes="96px"
            className="relative h-[72%] w-[72%] object-contain drop-shadow-[0_0_12px_rgba(214,176,104,0.5)]"
          />
        </span>
        <span className="evid-flip-face evid-flip-back">
          <span aria-hidden="true" className="evid-flip-back-ring" />
          <Image
            src="/evid-dgc-full.png"
            alt=""
            width={1024}
            height={789}
            sizes="(max-width: 640px) 152px, 200px"
            className="evid-flip-back-logo"
          />
          <span aria-hidden="true" className="evid-flip-back-sheen" />
        </span>
      </span>
      <span className="sr-only">EVID DGC</span>
    </button>
  );
}
