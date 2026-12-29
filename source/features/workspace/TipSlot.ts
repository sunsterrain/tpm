import type { ReactNode } from "react";
import { useRef } from "react";

export function TipSlot({ children }: { children: any }) {
  const shownTipIDRef = useRef<any>(null);
  return children({
    requestShowTip: (tipID: string | null | undefined, { durationSeconds = 0 }: { durationSeconds?: number } = {}) => {
      if (shownTipIDRef.current) return false;
      shownTipIDRef.current = tipID;
      if (durationSeconds > 0) {
        setTimeout(() => {
          shownTipIDRef.current = null;
        }, 1000 * durationSeconds);
      }
      return true;
    },
  });
}
