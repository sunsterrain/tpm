import { releasePending, nextRequestID, setPendingUserID } from "../recoveryCodesRequestState.js";

/** What happens when an authenticator app or passkey has been set up: show the new recovery codes, or go back to the overview. */
export function createSetupHandlers({
  sessionUserID,
  setIsConfirmingSetup,
  deliverRecoveryCodes,
  requestIDRef,
  setEntryName,
  setCodes,
  showSecurityView,
  showOverviewWithMessage,
  showOverview,
  refreshStatus,
}) {
  const deliverSetupCodes = ({ codes, name }) => {
    releasePending(sessionUserID);
    setIsConfirmingSetup(false);
    if (
      deliverRecoveryCodes({
        requestID: requestIDRef.current,
        codes,
        entryName: name,
      })
    ) {
      setEntryName(name);
      setCodes(codes);
      showSecurityView("codes");
    }
  };
  const finishSetup = ({ codes, name = null, message }) => {
    if (codes) {
      deliverSetupCodes({ codes, name });
      return;
    }
    releasePending(sessionUserID);
    setIsConfirmingSetup(false);
    showOverviewWithMessage({ message });
  };
  const cancelSetup = () => {
    showOverview();
    refreshStatus();
  };
  const handleConfirmingChange = (isConfirming) => {
    if (isConfirming) {
      requestIDRef.current = nextRequestID();
      setPendingUserID(sessionUserID);
    } else releasePending(sessionUserID);
    setIsConfirmingSetup(isConfirming);
  };
  return { deliverSetupCodes, finishSetup, cancelSetup, handleConfirmingChange };
}
