import { Anchor } from "../../components/ui/Anchor.jsx";
import { Box } from "../../components/ui/Box.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Label } from "../../components/ui/Label.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { SplitRow } from "../../components/ui/SplitRow.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";

export function CancelledRow(props) {
  return (
    <SplitRow className="flex-row" align="start" gap="3" wrapItems {...props} />
  );
}

export function CancelledSection(props) {
  return (
    <Stack
      textSize="sm"
      weight="semibold"
      layout="inline"
      align="center"
      wrapItems
      gap="2.5"
      {...props}
    />
  );
}

export function UpdatePlanSection(props) {
  return (
    <Stack
      noShrink
      layout="inline"
      align="center"
      gap="2"
      wrapItems
      {...props}
    />
  );
}

export function PlansText(props) {
  return (
    <Paragraph
      scale="tiny"
      weight="semibold"
      extraClassName="uppercase tracking-wider"
      tone="soft"
      {...props}
    />
  );
}

export function PaddleTotalRow(props) {
  return (
    <SplitRow
      mt="1"
      pt="2"
      gap="3"
      borderTop
      line="slateGlass"
      textSize="sm"
      weight="semibold"
      extraClassName="text-slate-900 dark:text-white"
      {...props}
    />
  );
}

export function SelectAPlanColumn(props) {
  return (
    <Column mt="1" gap="3" pt="3" borderTop line="slateGlass" {...props} />
  );
}

export function CloudSyncSubscriptionPlanItem(props) {
  return (
    <Label
      layout="column"
      gap="2"
      padding="3"
      rounded="lg"
      bordered
      cursor="pointer"
      transition="colors"
      {...props}
    />
  );
}

export function CurrentText(props) {
  return (
    <Text
      tone="link"
      scale="tiny"
      weight="medium"
      rounded="base"
      px="1.5"
      py="0.5"
      className="bg-blue-100 dark:bg-blue-500/20"
      {...props}
    />
  );
}

export function CloudSyncSubscriptionQuantityPanel(props) {
  return (
    <SplitRow
      gap="2"
      ms="7"
      pt="1"
      borderTop
      extraClassName="border-slate-200 dark:border-white/10"
      {...props}
    />
  );
}

export function SelectedQuantityText(props) {
  return (
    <Text
      w="8"
      layout="center"
      scale="sm"
      weight="medium"
      extraClassName="tabular-nums"
      {...props}
    />
  );
}

export function LoadingPreviewRow(props) {
  return <CenteredRow grow gap="2" textSize="xs" tone="soft" {...props} />;
}

export function PlanChangeDetailsColumn(props) {
  return (
    <Column
      gap="2"
      padding="3"
      rounded="lg"
      fill="mist"
      textSize="sm"
      {...props}
    />
  );
}

export function UpdatedPlanColumn(props) {
  return (
    <Column
      gap="1"
      textSize="xs"
      tone="bodyLight"
      borderTop
      extraClassName="border-slate-200 dark:border-white/10"
      pt="2"
      mt="1"
      {...props}
    />
  );
}

export function TaxRow(props) {
  return (
    <SplitRow
      borderTop
      line="slateGlass"
      pt="1"
      mt="1"
      align="none"
      {...props}
    />
  );
}

export function CreCard(props) {
  return (
    <Box
      tone="bodyLight"
      line="slateGlass"
      space="1"
      textSize="xs"
      mt="1"
      pt="2"
      borderTop
      {...props}
    />
  );
}

export function CloudSyncBillingPortalLink(props) {
  return (
    <Anchor
      layout="inlineCenter"
      tone="link"
      scale="sm"
      weight="medium"
      gap="2"
      rounded="md"
      px="4"
      py="3"
      fullWidth
      fill="grayFaint"
      line="medium"
      border
      transition="colors"
      className="dark:border-zinc-700 dark:bg-zinc-900 hover:bg-gray-100 dark:hover:bg-zinc-800"
      {...props}
    />
  );
}
