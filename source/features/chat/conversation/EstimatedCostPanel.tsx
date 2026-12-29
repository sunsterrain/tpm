import { AlertCircleIcon } from "../../../shared/icons/AlertCircleIcon.tsx";

import { tooltip } from "../../../shared/ui/tooltip.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";

import { StatLabel } from "../../../shared/ui/text/StatLabel.tsx";

import { Panel } from "../ui/Panel.tsx";

export function EstimatedCostPanel({ totalCostUSD }: { totalCostUSD: any }) {
  return (
    <Panel className="flex flex-col gap-2">
      <StatLabel>
        <Trans id="Estimated cost" />
      </StatLabel>
      <div
        className="flex items-center gap-1 w-fit cursor-default font-semibold text-base"
        {...tooltip(
          i18n._(
            "Cost are estimated and will not be 100% accurate. Please refer to the billing section of your AI provider dashboard for the actual cost.",
          ),
        )}
      >
        <span className="text-slate-900 dark:text-white">{`$${(totalCostUSD || 0).toFixed(4).toLocaleString()}`}</span>
        <AlertCircleIcon className="sm:inline-block hidden w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400" />
      </div>
    </Panel>
  );
}
