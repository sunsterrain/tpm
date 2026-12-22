import { useLingui } from "@lingui/react";
import { getTextDirection } from "./RightToLeftLayoutUtilities.jsx";
function useTextDirection() {
  const { i18n } = useLingui();
  const textDirection = getTextDirection(i18n.locale);
  const matches = textDirection === "rtl";
  return {
    direction: textDirection,
    isRtl: matches,
    inlineStartPlace: matches ? "right" : "left",
    inlineEndPlace: matches ? "left" : "right",
  };
}
export { useTextDirection };
