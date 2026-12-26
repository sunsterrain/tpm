import { recoveryCodesListeners } from "./recoveryCodesRequestState.js";
import { useEffect } from "react";

/** Calls onCodes when new recovery codes arrive for the user who opened this page. */
export function useRecoveryCodesListener({ sessionUserID, currentUserID, onCodes }) {
  useEffect(() => {
    const handleRecoveryCodes = (recoveryCodesEvent) => {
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
