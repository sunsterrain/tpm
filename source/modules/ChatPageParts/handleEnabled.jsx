import { useEffect, useState } from "react";
import "../ChatPage.jsx";
import {
  MfaVerificationForm,
  MFA_STATUS_CHANGED_EVENT,
  handlePathBody,
  setMfaVerificationState,
} from "../account/MfaVerificationForm.jsx";
function useMfaVerificationStatus({ enabled }) {
  const [storedValue, setStoredValue] = useState(MfaVerificationForm);
  useEffect(() => {
    if (!enabled) return;
    let isCancelled = false;
    const updateState = (event) => setStoredValue(event.detail);
    window.addEventListener(MFA_STATUS_CHANGED_EVENT, updateState);
    handlePathBody({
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
export { useMfaVerificationStatus };
