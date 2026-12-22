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
    let flag = false;
    const updateState = (value) => setState(value.detail);
    window.addEventListener(MFA_STATUS_CHANGED_EVENT, updateState);
    handlePathBody({
      path: "",
      method: "GET",
    }).then(({ ok, json }) => {
      if (!flag && ok) {
        setMfaVerificationState(json);
        setState(json);
      }
    });
    return () => {
      flag = true;
      window.removeEventListener(MFA_STATUS_CHANGED_EVENT, updateState);
    };
  }, [enabled]);
  return state;
}
export { useMfaVerificationStatus };
