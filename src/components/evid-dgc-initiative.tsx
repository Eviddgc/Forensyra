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
      className={`relative inline-flex max-w-full items-center gap-4 rounded-2xl sm:gap-5 border border-border-gold/50 bg-gradient-to-br from-accent/10 via-background/50 to-transparent py-4 pl-3 pr-4 sm:pl-4 sm:pr-6 shadow-[0_0_34px_-14px] shadow-accent/50 ${className}`}
    >
      {/* Transparent mark on a soft gold halo with fine rings. */}
      <span className="relative flex h-16 w-16 shrink-0 items-center justify-center sm:h-20 sm:w-20">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(214,176,104,0.30),rgba(214,176,104,0.06)_62%,transparent_72%)]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-accent/35"
        />
        <span
          aria-hidden="true"
          className="absolute inset-[5px] rounded-full border border-accent/15"
        />
        <Image
          src="/evid-dgc-mark.png"
          alt="EVID DGC logo"
          width={256}
          height={256}
          sizes="80px"
          className="relative h-[72%] w-[72%] object-contain drop-shadow-[0_0_10px_rgba(214,176,104,0.45)]"
        />
      </span>
      <span className="min-w-0">
        <span className="block text-balance text-[14px] font-medium leading-snug text-foreground sm:text-base">
          {name} is a community initiative of
        </span>
        <span className="font-display mt-1.5 block whitespace-nowrap text-[1.35rem] font-semibold leading-none tracking-[0.12em] text-accent sm:text-[1.7rem]">
          EVID DGC
        </span>
      </span>
    </div>
  );
}
