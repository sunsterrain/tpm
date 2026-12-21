import * as React from "react";
import "../ChatPage.jsx";
import {
  MfaVerificationForm,
  MFA_STATUS_CHANGED_EVENT,
  handlePathBody,
  setMfaVerificationState,
} from "../account/MfaVerificationForm.jsx";
export function handleEnabled({ enabled }) {
  let [t, s] = React.useState(MfaVerificationForm);
  React.useEffect(() => {
    if (!enabled) return;
    let t = !1,
      a = (e) => s(e.detail);
    window.addEventListener(MFA_STATUS_CHANGED_EVENT, a);
    handlePathBody({
      path: "",
      method: "GET",
    }).then(({ ok: e, json }) => {
      if (!t && e) {
        setMfaVerificationState(json);
        s(json);
      }
    });
    return () => {
      t = !0;
      window.removeEventListener(MFA_STATUS_CHANGED_EVENT, a);
    };
  }, [enabled]);
  return t;
}
