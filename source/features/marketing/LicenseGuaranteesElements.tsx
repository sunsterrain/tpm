import { Box } from "../../shared/ui/Box.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function GuaranteeCheck(props: TextProps) {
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

export function DayMoneyBackGuaranteeCard(props: StackProps) {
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

export function MoneyBackRow(props: StackProps) {
  return (
    <CenteredRow from="onlyPhone" className="flex-row" wrapItems gapX="2" gapY="1" {...props} />
  );
}
