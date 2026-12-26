import { tooltip } from "../../shared/ui/tooltip.js";
import { useLingui } from "@lingui/react";
import { Row } from "../../shared/ui/Row.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Text } from "../../shared/ui/Text.jsx";
import { SlidersIcon } from "../../shared/icons/SlidersIcon.jsx";
import { SunIcon } from "../../shared/icons/SunIcon.jsx";

export function ModelIndicators({ showCustomParamsIndicator, showLimitsIndicator, className }) {
  const { _ } = useLingui();
  if (showCustomParamsIndicator || showLimitsIndicator) {
    return (
      <Row gap="2" className={joinClassNames(className)}>
        {showCustomParamsIndicator ? (
          <Text
            layout="inlineFlex"
            noShrink
            className="text-orange-600"
            {...tooltip(
              _({
                id: "x8gUnR" /* Custom parameters applied */,
              }),
            )}
          >
            <SlidersIcon className="h-3 w-3" />
          </Text>
        ) : null}
        {showLimitsIndicator ? (
          <Text
            layout="inlineFlex"
            noShrink
            className="text-slate-400"
            {...tooltip(
              _({
                id: "FWdNXB" /* Access and limits applied */,
              }),
            )}
          >
            <SunIcon className="h-3 w-3" />
          </Text>
        ) : null}
      </Row>
    );
  }
  return null;
}
