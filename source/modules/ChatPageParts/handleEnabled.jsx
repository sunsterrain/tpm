import * as React from "react";
import "../ChatPage.jsx";
import { MfaVerificationForm_f, MfaVerificationForm_I, handlePathBody, MfaVerificationForm_b } from "../account/MfaVerificationForm.jsx";
export function handleEnabled({
  enabled
}) {
  let [t, s] = React.useState(MfaVerificationForm_f);
  return React.useEffect(() => {
    if (!enabled) return;
    let t = !1,
      a = e => s(e.detail);
    return window.addEventListener(MfaVerificationForm_I, a), handlePathBody({
      path: "",
      method: "GET"
    }).then(({
      ok: e,
      json
    }) => {
      !t && e && (MfaVerificationForm_b(json), s(json));
    }), () => {
      t = !0, window.removeEventListener(MfaVerificationForm_I, a);
    };
  }, [enabled]), t;
}
