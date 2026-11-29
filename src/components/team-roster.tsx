import Link from "next/link";
import { Lock, MapPin, User } from "lucide-react";
import { LinkedInIcon } from "@/components/brand-icons";
import { Badge } from "@/components/badge";
import { cardClass } from "@/lib/ui";
import type { Entry } from "@/lib/content";
import { isRoleFilled, ROLE_SEAT_CAPACITY } from "@/lib/role-capacity";
import { cn } from "@/lib/utils";
import { ProtectedArea } from "@/components/protected-area";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function MemberSlot({
  member,
  roleTitle,
  filled = false,
}: {
  member?: Entry;
  roleTitle: string;
  filled?: boolean;
}) {
  if (!member) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-[#d4af5f]/30 bg-[#10141c]/40 p-4 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-dashed border-accent/30 bg-accent/5 text-accent/60">
          <User aria-hidden="true" className="h-6 w-6" />
        </div>
        <p className="text-xs text-muted">{filled ? "Seat filled" : "Open seat"}</p>
        {filled ? <p className="text-[11px] text-muted">Member profile coming soon</p> : <Link
          href="/apply"
          className="text-[11px] font-medium text-accent-2 underline"
        >
          Apply
        </Link>}
      </div>
    );
  }

  const linkedin = member.links.find((link) => /linked/i.test(link.label));

  return (
    <div className="group/member flex flex-col items-center gap-2 rounded-xl border border-[#d4af5f]/25 bg-[#151922]/50 p-4 text-center transition duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-[1.02] hover:border-accent/60 hover:bg-[#1a2029]/60 hover:shadow-[0_18px_40px_-18px] hover:shadow-accent/40 motion-safe:active:scale-[1.04]">
      <div
        tabIndex={0}
        role="img"
        aria-label={`Photo of ${member.title}. Hover or tap to enlarge.`}
        className="relative z-10 flex h-20 w-20 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-accent/40 bg-accent/10 font-mono text-sm font-semibold text-accent outline-none transition-all duration-500 ease-out motion-safe:hover:z-40 motion-safe:hover:scale-[2.6] motion-safe:hover:border-accent motion-safe:hover:shadow-[0_24px_60px_-12px] motion-safe:hover:shadow-accent/60 motion-safe:group-hover/member:border-accent/70 motion-safe:active:z-40 motion-safe:active:scale-[2.6] motion-safe:focus-visible:z-40 motion-safe:focus-visible:scale-[2.6] motion-safe:focus-visible:border-accent motion-safe:focus-visible:shadow-[0_24px_60px_-12px] motion-safe:focus-visible:shadow-accent/60"
      >
        {member.cover ? (
          <span
            aria-hidden="true"
            draggable={false}
            style={{ backgroundImage: `url("${member.cover}")` }}
            className="pointer-events-none block h-full w-full bg-contain bg-center bg-no-repeat"
          />
        ) : (
          initials(member.title) || "FX"
        )}
      </div>
      <div className="min-w-0">
        <p className="break-words text-sm font-semibold leading-snug text-foreground">
          {member.title}
        </p>
        <p className="text-[11px] text-accent">{roleTitle}</p>
      </div>
      {member.location ? (
        <span className="inline-flex items-center gap-1 text-[11px] text-muted">
          <MapPin className="h-3 w-3" />
          {member.location}
        </span>
      ) : null}
      {linkedin ? (
        <a
          href={linkedin.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`${member.title} on LinkedIn`}
          className="rounded-full border border-border p-1.5 text-muted transition hover:border-accent/60 hover:text-accent"
        >
          <LinkedInIcon className="h-3.5 w-3.5" />
        </a>
      ) : null}
    </div>
  );
}

export function TeamRoster({
  roles,
  members,
}: {
  roles: Entry[];
  members: Entry[];
}) {
  const membersByRole = new Map<string, Entry[]>();
  for (const member of members) {
    if (!member.roleId) continue;
    const list = membersByRole.get(member.roleId) ?? [];
    list.push(member);
    membersByRole.set(member.roleId, list);
  }

  return (
    <ProtectedArea>
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {roles.map((role, index) => {
        const holders = membersByRole.get(role.slug) ?? [];
        const filled = isRoleFilled(holders.length, role.slug);
        const slots = Array.from({ length: Math.max(ROLE_SEAT_CAPACITY, holders.length) }, (_, seat) => holders[seat]);
        if (role.comingSoon) {
          return (
            <div
              key={role.slug}
              className={cn(
                cardClass,
                "relative flex flex-col overflow-hidden p-5 opacity-70 select-none",
              )}
            >
              {/* blurred content hint */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-xs text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1 text-base font-semibold text-foreground blur-[3px]" aria-hidden="true">
                    Classified specialisation
                  </h3>
                  <p className="mt-1 text-xs text-muted blur-[2px]">
                    Revealing soon. This role opens in Phase 2.
                  </p>
                </div>
                <Badge variant="muted">Soon</Badge>
              </div>

              {/* lock overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-[inherit] bg-background/60 backdrop-blur-[1px]">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent">
                  <Lock className="h-4 w-4" />
                </span>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                  Revealing soon
                </p>
                <p className="max-w-[16rem] text-center text-xs text-muted">
                  This role is coming in Phase 2. Stay tuned.
                </p>
              </div>
            </div>
          );
        }
        return (
          <div
            key={role.slug}
            className={cn(cardClass, "flex flex-col p-5")}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-mono text-xs text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-1 text-base font-semibold text-foreground">
                  {role.title}
                </h3>
                {role.description ? (
                  <p className="mt-1 text-xs text-muted">{role.description}</p>
                ) : null}
              </div>
              <Badge variant={filled ? "success" : "accent"}>
                {filled ? "Filled" : "Open"}
              </Badge>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {slots.map((member, slotIndex) => (
                <MemberSlot
                  key={slotIndex}
                  member={member}
                  roleTitle={role.title}
                  filled={filled}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
    </ProtectedArea>
  );
}
