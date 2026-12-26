import { recoveryCodesListeners } from "./recoveryCodesRequestState.ts";
import { useEffect } from "react";

/** Calls onCodes when new recovery codes arrive for the user who opened this page. */
export function useRecoveryCodesListener({
  sessionUserID,
  currentUserID,
  onCodes,
}: {
  sessionUserID: any;
  currentUserID: any;
  onCodes: (...args: any[]) => any;
}) {
  useEffect(() => {
    const handleRecoveryCodes = (recoveryCodesEvent: any) => {
      if (
        recoveryCodesEvent.userID === sessionUserID &&
        recoveryCodesEvent.userID === currentUserID
      ) {
        onCodes(recoveryCodesEvent);
      }
    };
    recoveryCodesListeners.add(handleRecoveryCodes);
    return () => {
      recoveryCodesListeners.delete(handleRecoveryCodes);
    };
  }, [sessionUserID, currentUserID]);
}
