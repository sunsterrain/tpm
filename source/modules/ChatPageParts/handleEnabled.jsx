import * as React from "react";
import "../ChatPage.jsx";
import {
  MfaVerificationForm,
  MFA_STATUS_CHANGED_EVENT,
  handlePathBody,
  setMfaVerificationState,
} from "../account/MfaVerificationForm.jsx";
function useMfaVerificationStatus({ enabled }) {
  let [state, setState] = React.useState(MfaVerificationForm);
  React.useEffect(() => {
    if (!enabled) return;
    let flag = false,
      helper = (value) => setState(value.detail);
    window.addEventListener(MFA_STATUS_CHANGED_EVENT, helper);
    handlePathBody({
      path: "",
      method: "GET",
    }).then(({ ok: ok, json }) => {
      if (!flag && ok) {
        setMfaVerificationState(json);
        setState(json);
      }
    });
    return () => {
      flag = true;
      window.removeEventListener(MFA_STATUS_CHANGED_EVENT, helper);
    };
  }, [enabled]);
  return state;
}
export { useMfaVerificationStatus };
