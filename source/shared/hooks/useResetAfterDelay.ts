import { useEffect } from "react";

/** Calls `reset` once `isActive` has been on for `delay` ms. For short "Copied" or "Are you sure?" states. */
export function useResetAfterDelay(isActive: unknown, reset: () => void, delay: number) {
  useEffect(() => {
    if (!isActive) return;
    const timeoutID = setTimeout(reset, delay);
    return () => clearTimeout(timeoutID);
  }, [isActive]);
}
