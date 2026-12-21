import { useLingui } from "@lingui/react";
import { b as RightToLeftLayoutUtilities_b } from "./RightToLeftLayoutUtilities.jsx";
function TextDirectionHook_f() {
  let {
      i18n
    } = useLingui(),
    i = RightToLeftLayoutUtilities_b(i18n.locale),
    n = "rtl" === i;
  return {
    direction: i,
    isRtl: n,
    inlineStartPlace: n ? "right" : "left",
    inlineEndPlace: n ? "left" : "right"
  };
}
export { TextDirectionHook_f };
