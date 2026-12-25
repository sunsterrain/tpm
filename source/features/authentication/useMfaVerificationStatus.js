import { useEffect, useState } from "react";
import { requestMfaEndpoint } from "./requestMfaEndpoint.js";
import {
  MfaVerificationForm,
  MFA_STATUS_CHANGED_EVENT,
  setMfaVerificationState,
} from "./MfaVerificationForm.jsx";

export function useMfaVerificationStatus({ enabled }) {
  const [storedValue, setStoredValue] = useState(MfaVerificationForm);
  useEffect(() => {
    if (!enabled) return;
    let isCancelled = false;
    const updateState = (event) => setStoredValue(event.detail);
    window.addEventListener(MFA_STATUS_CHANGED_EVENT, updateState);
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
      window.removeEventListener(MFA_STATUS_CHANGED_EVENT, updateState);
    };
  }, [enabled]);
  return storedValue;
}
