import { useRef } from "react";
export function TipSlot({ children }) {
  const ref = useRef(null);
  return children({
    requestShowTip: (tipID, { durationSeconds = 0 } = {}) =>
      !ref.current &&
      ((ref.current = tipID),
      durationSeconds > 0 &&
        setTimeout(() => {
          ref.current = null;
        }, 1e3 * durationSeconds),
      true),
  });
}
