import { Box } from "../../components/ui/Box.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { InlineRow } from "../../components/ui/InlineRow.jsx";

export function GuaranteeCheck(props) {
  return (
    <InlineRow
      tone="success"
      noShrink
      rounded="full"
      padding="0.5"
      justify="center"
      className="bg-green-100 dark:bg-green-900/50 dark:text-green-400"
      {...props}
    />
  );
}

export function DayMoneyBackGuaranteeCard(props) {
  return (
    <Box
      from="smallFlex"
      align="center"
      justify="center"
      gap="2"
      className="flex-row divide-x divide-slate-900/10 dark:divide-white/10"
      {...props}
    />
  );
}

export function MoneyBackRow(props) {
  return (
    <CenteredRow
      from="onlyPhone"
      className="flex-row"
      wrapItems
      gapX="2"
      gapY="1"
      {...props}
    />
  );
}
