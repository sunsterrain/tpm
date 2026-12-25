import { useRef } from "react";

export function TipSlot({ children }) {
  const ref = useRef(null);
  return children({
    requestShowTip: (tipID, { durationSeconds = 0 } = {}) => {
      if (ref.current) return false;
      ref.current = tipID;
      if (durationSeconds > 0) {
        setTimeout(() => {
          ref.current = null;
        }, 1e3 * durationSeconds);
      }
      return true;
    },
  });
}
