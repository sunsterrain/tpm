import * as React from "react";
import "../ChatPage.jsx";
import {
  MfaVerificationForm,
  MFA_STATUS_CHANGED_EVENT,
  handlePathBody,
  setMfaVerificationState,
} from "../account/MfaVerificationForm.jsx";
export function handleEnabled({ enabled }) {
  let [state, setState] = React.useState(MfaVerificationForm);
  React.useEffect(() => {
    if (!enabled) return;
    let isMissing = !1,
      helper = (value) => setState(value.detail);
    window.addEventListener(MFA_STATUS_CHANGED_EVENT, helper);
    handlePathBody({
      path: "",
      method: "GET",
    }).then(({ ok: ok, json }) => {
      if (!isMissing && ok) {
        setMfaVerificationState(json);
        setState(json);
      }
    });
    return () => {
      isMissing = !0;
      window.removeEventListener(MFA_STATUS_CHANGED_EVENT, helper);
    };
  }, [enabled]);
  return state;
}
