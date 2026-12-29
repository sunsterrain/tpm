import { tooltip } from "../../shared/ui/tooltip.ts";
import { useLingui } from "@lingui/react";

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
  const { _: translate } = useLingui();
  if (showCustomParamsIndicator || showLimitsIndicator) {
    return (
      <div className={`flex items-center gap-2 ${className ?? ""}`}>
        {showCustomParamsIndicator ? (
          <span
            className="inline-flex shrink-0 text-orange-600"
            {...tooltip(translate("Custom parameters applied"))}
          >
            <SlidersIcon className="w-3 h-3" />
          </span>
        ) : null}
        {showLimitsIndicator ? (
          <span
            className="inline-flex shrink-0 text-slate-400"
            {...tooltip(translate("Access and limits applied"))}
          >
            <SunIcon className="w-3 h-3" />
          </span>
        ) : null}
      </div>
    );
  }
  return null;
}
