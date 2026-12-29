import { recoveryCodesListeners } from "./recoveryCodesRequestState.ts";
import { useEffect } from "react";

/** Calls onCodes when new recovery codes arrive for the user who opened this page. */
export function useRecoveryCodesListener({
  sessionUserID,
  currentUserID,
  onCodes,
}: {
  sessionUserID: string;
  currentUserID: string;
  onCodes: (recoveryCodesEvent: any) => void;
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
