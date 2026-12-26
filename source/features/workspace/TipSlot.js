import { useRef } from "react";

export function TipSlot({ children }) {
  const shownTipIDRef = useRef(null);
  return children({
    requestShowTip: (tipID, { durationSeconds = 0 } = {}) => {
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
