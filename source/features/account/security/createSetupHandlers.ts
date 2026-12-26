import type { Message } from "../../../shared/types";
import { releasePending, nextRequestID, setPendingUserID } from "../recoveryCodesRequestState.ts";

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
}: {
  sessionUserID: any;
  setIsConfirmingSetup: (value: any) => void;
  deliverRecoveryCodes: any;
  requestIDRef: { current: any };
  setEntryName: (value: any) => void;
  setCodes: (value: any) => void;
  showSecurityView: (...args: any[]) => any;
  showOverviewWithMessage: (...args: any[]) => any;
  showOverview: (...args: any[]) => any;
  refreshStatus: (...args: any[]) => any;
}) {
  const deliverSetupCodes = ({ codes, name }: { codes: any; name: any }) => {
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
  const finishSetup = ({
    codes,
    name = null,
    message,
  }: {
    codes: any;
    name?: any;
    message: Message;
  }) => {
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
  const handleConfirmingChange = (isConfirming: boolean) => {
    if (isConfirming) {
      requestIDRef.current = nextRequestID();
      setPendingUserID(sessionUserID);
    } else releasePending(sessionUserID);
    setIsConfirmingSetup(isConfirming);
  };
  return { deliverSetupCodes, finishSetup, cancelSetup, handleConfirmingChange };
}
