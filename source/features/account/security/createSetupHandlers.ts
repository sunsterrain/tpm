import type { Dispatch, SetStateAction } from "react";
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
  sessionUserID: string;
  setIsConfirmingSetup: Dispatch<SetStateAction<boolean>>;
  deliverRecoveryCodes: (value: { requestID: any; codes: any; entryName: any }) => boolean;
  requestIDRef: { current: any };
  setEntryName: (value: string | undefined | null) => void;
  setCodes: Dispatch<any>;
  showSecurityView: (nextView: string) => void;
  showOverviewWithMessage: (...args: any[]) => any;
  showOverview: () => void;
  refreshStatus: () => Promise<void>;
}) {
  const deliverSetupCodes = ({ codes, name }: { codes: any; name: string | null | undefined }) => {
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
    name?: string | null | undefined;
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
