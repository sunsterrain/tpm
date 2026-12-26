import { useEffect, useState } from "react";
import { requestMfaEndpoint } from "./requestMfaEndpoint.ts";
import {
  MfaVerificationForm,
  MFA_STATUS_CHANGED_EVENT,
  setMfaVerificationState,
} from "./MfaVerificationForm.jsx";

export function useMfaVerificationStatus({ enabled }: { enabled: boolean }) {
  const [storedValue, setStoredValue] = useState(MfaVerificationForm);
  useEffect(() => {
    if (!enabled) return;
    let isCancelled = false;
    const handleStatusChange = (event: any) => setStoredValue(event.detail);
    window.addEventListener(MFA_STATUS_CHANGED_EVENT, handleStatusChange);
    requestMfaEndpoint({
      path: "",
      method: "GET",
    }).then(({ ok, json }) => {
      if (!isCancelled && ok) {
        setMfaVerificationState(json);
        setStoredValue(json);
      }
    });
    return () => {
      isCancelled = true;
      window.removeEventListener(MFA_STATUS_CHANGED_EVENT, handleStatusChange);
    };
  }, [enabled]);
  return storedValue;
}
