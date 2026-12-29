import { tooltip } from "../../../shared/ui/tooltip.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Text } from "../../../shared/ui/Text.tsx";
import { StatLabel } from "../../../shared/ui/text/StatLabel.tsx";
import { MutedHintIcon } from "../ui/MutedHintIcon.tsx";
import { Panel } from "../ui/Panel.tsx";
import { StatHeadingRow } from "../ui/StatHeadingRow.tsx";

export function EstimatedCostPanel({ totalCostUSD }: { totalCostUSD: any }) {
  return (
    <Panel layout="column" gap="2">
      <StatLabel>
        <Trans id="OPndva" /* Estimated cost */ />
      </StatLabel>
      <StatHeadingRow
        {...tooltip(
          i18n._({
            id: "8MKAc9" /* Cost are estimated and will not be 100% accurate. Please refer to the billing section of y... */,
          }),
        )}
      >
        <Text tone="strong">{`$${(totalCostUSD || 0).toFixed(4).toLocaleString()}`}</Text>
        <MutedHintIcon />
      </StatHeadingRow>
    </Panel>
  );
}
