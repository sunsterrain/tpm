import { useLingui } from "@lingui/react";
import { getTextDirection } from "./RightToLeftLayoutUtilities.jsx";
function TextDirectionHook() {
  let { i18n } = useLingui(),
    textDirection = getTextDirection(i18n.locale),
    matches = textDirection === "rtl";
  return {
    direction: textDirection,
    isRtl: matches,
    inlineStartPlace: matches ? "right" : "left",
    inlineEndPlace: matches ? "left" : "right",
  };
}
export { TextDirectionHook };
