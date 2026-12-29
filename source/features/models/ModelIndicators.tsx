import { tooltip } from "../../shared/ui/tooltip.ts";
import { useLingui } from "@lingui/react";
import { Row } from "../../shared/ui/Row.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { SlidersIcon } from "../../shared/icons/SlidersIcon.tsx";
import { SunIcon } from "../../shared/icons/SunIcon.tsx";

interface ModelIndicatorsProps {
  showCustomParamsIndicator: boolean;
  showLimitsIndicator: boolean;
  className?: string;
}

export function ModelIndicators({
  showCustomParamsIndicator,
  showLimitsIndicator,
  className,
}: ModelIndicatorsProps) {
  const { _ } = useLingui();
  if (showCustomParamsIndicator || showLimitsIndicator) {
    return (
      <Row gap="2" className={className}>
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
            <SlidersIcon size="3" />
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
            <SunIcon size="3" />
          </Text>
        ) : null}
      </Row>
    );
  }
  return null;
}
