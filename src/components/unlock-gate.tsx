"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { UNLOCK_KEY } from "@/components/case-unlock";

/** Shows its children only after the lock screen was passed in this browser tab. */
export function UnlockGate({ children, backTo }: { children: React.ReactNode; backTo: string }) {
  const router = useRouter();
  const [ok, setOk] = useState(false);

  useEffect(() => {
    let passed = false;
    try {
      passed = sessionStorage.getItem(UNLOCK_KEY) === "1";
    } catch {
      passed = false;
    }
    if (passed) setOk(true);
    else router.replace(backTo);
  }, [router, backTo]);

  if (!ok) return <div className="min-h-[60vh]" aria-hidden="true" />;
  return <>{children}</>;
}
