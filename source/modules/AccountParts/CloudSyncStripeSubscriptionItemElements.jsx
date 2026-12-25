import { LinkButton } from "../components/ui/LinkButton.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function TypingMindCloudSection(props) {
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

export function CloudSyncStripeSubscriptionManageBillingButton(props) {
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

export function StripeTotalRow(props) {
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
