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
    <a
      href="https://linkedin.com/company/evid-dgc"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} is a community initiative of EVID DGC. Opens the EVID DGC LinkedIn page in a new tab.`}
      className={`group relative inline-flex max-w-full items-center gap-4 rounded-2xl transition duration-300 hover:-translate-y-0.5 hover:border-accent hover:shadow-accent/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:gap-5 border border-border-gold/50 bg-gradient-to-br from-accent/10 via-background/50 to-transparent py-4 pl-3 pr-4 sm:pl-4 sm:pr-6 shadow-[0_0_34px_-14px] shadow-accent/50 ${className}`}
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
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 shrink-0 self-start text-accent/70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
      >
        <path d="M7 17 17 7M8 7h9v9" />
      </svg>
    </a>
  );
}
