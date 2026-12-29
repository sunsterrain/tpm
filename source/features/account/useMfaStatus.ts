import { useState } from "react";
import {
  MfaVerificationForm,
  setMfaVerificationState,
  MFA_STATUS_CHANGED_EVENT,
  getMfaErrorMessage,
} from "../authentication/MfaVerificationForm.tsx";
import { requestMfaEndpoint } from "../authentication/requestMfaEndpoint.ts";

/** Loads the two-step sign-in status of the account. */
export function useMfaStatus(isMountedRef: { current: any }) {
  const [json, setJson] = useState(MfaVerificationForm);
  const [mfaErrorMessage, setMfaErrorMessage] = useState<string | null>(null);
  const [isStatusLoaded, setIsStatusLoaded] = useState(false);
  const refreshStatus = async () => {
    setMfaErrorMessage(null);
    const { ok, json } = await requestMfaEndpoint({
      path: "",
      method: "GET",
    });
    setIsStatusLoaded(true);
    if (ok) {
      if (isMountedRef.current) {
        setJson(json);
        setMfaVerificationState(json);
        window.dispatchEvent(
          new CustomEvent(MFA_STATUS_CHANGED_EVENT, {
            detail: json,
          }),
        );
      }
    } else
      setMfaErrorMessage(
        getMfaErrorMessage({
          json,
        }),
      );
  };
  const hasJson = !!json;
  return { json, mfaErrorMessage, isStatusLoaded, refreshStatus, hasJson };
}
