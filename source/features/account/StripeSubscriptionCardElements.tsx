import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function TypingMindCloudSection(props: StackProps) {
  return (
    <Stack
      textSize="sm"
      weight="medium"
      layout="inline"
      align="center"
      wrapItems
      gap="2"
      {...props}
    />
  );
}

export function CloudSyncStripeSubscriptionManageBillingButton(
  props: ComponentProps<typeof LinkButton>,
) {
  return (
    <LinkButton
      variant="linkSoft"
      weight="medium"
      layout="inlineRow"
      gap="1.5"
      transition="colors"
      scale="xs"
      noShrink
      className="focus-visible:underline disabled:text-slate-400 dark:disabled:text-slate-500 disabled:no-underline"
      {...props}
    />
  );
}

export function StripeTotalRow(props: ComponentProps<typeof SplitRow>) {
  return (
    <SplitRow
      gap="2"
      pt="1"
      borderTop
      line="slateGlass"
      weight="medium"
      extraClassName="text-slate-800 dark:text-slate-100"
      {...props}
    />
  );
}
