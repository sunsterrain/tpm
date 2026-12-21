import * as React from "react";
import { MfaVerificationFormSection1 } from "../ChatPage.jsx";
export function handleEnabled({
  enabled
}) {
  let [t, s] = React.useState(MfaVerificationFormSection1.f);
  return React.useEffect(() => {
    if (!enabled) return;
    let t = !1,
      a = e => s(e.detail);
    return window.addEventListener(MfaVerificationFormSection1.I, a), (0, MfaVerificationFormSection1.K)({
      path: "",
      method: "GET"
    }).then(({
      ok: e,
      json
    }) => {
      !t && e && ((0, MfaVerificationFormSection1.b)(json), s(json));
    }), () => {
      t = !0, window.removeEventListener(MfaVerificationFormSection1.I, a);
    };
  }, [enabled]), t;
}
