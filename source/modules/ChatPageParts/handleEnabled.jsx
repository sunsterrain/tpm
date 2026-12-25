import { useEffect, useState } from "react";
import "../ChatPage.jsx";
import {
  MfaVerificationForm,
  MFA_STATUS_CHANGED_EVENT,
  handlePathBody,
  setMfaVerificationState,
} from "../account/MfaVerificationForm.jsx";
function useMfaVerificationStatus({ enabled }) {
  const [state, setState] = useState(MfaVerificationForm);
  useEffect(() => {
    if (!enabled) return;
    let isCancelled = false;
    const updateState = (event) => setState(event.detail);
    window.addEventListener(MFA_STATUS_CHANGED_EVENT, updateState);
    handlePathBody({
      path: "",
      method: "GET",
    }).then(({ ok, json }) => {
      if (!isCancelled && ok) {
        setMfaVerificationState(json);
        setState(json);
      }
    });
    return () => {
      isCancelled = true;
      window.removeEventListener(MFA_STATUS_CHANGED_EVENT, updateState);
    };
  }, [enabled]);
  return state;
}
export { useMfaVerificationStatus };
