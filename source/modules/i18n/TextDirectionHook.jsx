import { useLingui } from "@lingui/react";
import { getTextDirection } from "./RightToLeftLayoutUtilities.jsx";
function TextDirectionHook() {
  let { i18n } = useLingui(),
    i = getTextDirection(i18n.locale),
    n = "rtl" === i;
  return {
    direction: i,
    isRtl: n,
    inlineStartPlace: n ? "right" : "left",
    inlineEndPlace: n ? "left" : "right",
  };
}
export { TextDirectionHook };
