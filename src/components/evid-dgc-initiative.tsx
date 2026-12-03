import Image from "next/image";

/** "FORENSYRA is a community initiative of EVID DGC" credit with the EVID DGC mark. */
export function EvidDgcInitiative({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  return (
    <div
      className={`relative inline-flex max-w-full items-center gap-4 rounded-2xl border border-border-gold/50 bg-gradient-to-br from-accent/10 via-background/40 to-transparent py-3 pl-3 pr-5 shadow-[0_0_30px_-12px] shadow-accent/40 ${className}`}
    >
      <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-white/95 p-1.5">
        <Image
          src="/evid-dgc-mark.png"
          alt="EVID DGC logo"
          width={256}
          height={256}
          sizes="56px"
          className="h-full w-full object-contain"
        />
      </span>
      <span className="min-w-0">
        <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
          {name} is a community initiative of
        </span>
        <span className="font-display mt-1 block text-lg font-semibold tracking-[0.14em] text-foreground">
          EVID DGC
        </span>
      </span>
    </div>
  );
}
