"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { UNLOCK_KEY } from "@/components/case-unlock";

/** Shows its children only after the lock screen was passed in this browser tab. */
export function UnlockGate({ children, backTo }: { children: React.ReactNode; backTo: string }) {
  const router = useRouter();
  const ok = useSyncExternalStore(
    () => () => {},
    () => {
      try {
        return sessionStorage.getItem(UNLOCK_KEY) === "1";
      } catch {
        return false;
      }
    },
    () => false,
  );

  useEffect(() => {
    if (!ok) router.replace(backTo);
  }, [ok, router, backTo]);

  if (!ok) return <div className="min-h-[60vh]" aria-hidden="true" />;
  return <>{children}</>;
}
