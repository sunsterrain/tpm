import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.tsx";
import { IconButton } from "../../shared/ui/IconButton.tsx";
import { MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { SummaryLine } from "../../shared/ui/SummaryLine.tsx";
import { UserOutlineIcon } from "../../shared/icons/UserOutlineIcon.tsx";
import type { MenuTriggerProps } from "../../shared/ui/MenuTrigger.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function CloudAccountSettingsFrame(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      variant="ghost"
      mutedWhenDisabled
      rounded="lg"
      layout="inlineCenter"
      transition="colors"
      box="square"
      antialiased
      outlineOffset
      tone="strong"
      outlineColor="slateMid"
      {...props}
    />
  );
}

export function AccountUserIcon(props: ComponentProps<typeof UserOutlineIcon>) {
  return (
    <UserOutlineIcon className="w-4 h-4 shrink-0 text-slate-600 dark:text-slate-300" {...props} />
  );
}

export function SettingsCloudAccountMenu(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      variant="ghost"
      layout="inlineCenter"
      mutedWhenDisabled
      tone="strong"
      rounded="lg"
      weight="semibold"
      gap="1.5"
      transition="colors"
      scale="sm"
      padding="iconMd"
      box="square"
      align="center"
      antialiased
      outlineOffset
      outlineColor="slateMid"
      leading="5"
      disabledFill="grayLight"
      className="-ms-1"
      {...props}
    />
  );
}

export function AccountLoadingRow(props: StackProps) {
  return <Stack layout="row" align="center" justify="center" py="2" {...props} />;
}

export function ShowInactiveSubscriptionsSummary(props: TextProps) {
  return (
    <SummaryLine
      layout="rowStart"
      tone="soft"
      hoverTone="body"
      scale="sm"
      gap="2"
      transition="colors"
      cursor="pointer"
      className="flex-row"
      {...props}
    />
  );
}

export function AccountDetailsChevron(props: ComponentProps<typeof ChevronRightIcon>) {
  return (
    <ChevronRightIcon
      className="w-3 h-3 shrink-0 transition-transform duration-200 group-open:rotate-90 rtl:group-open:-rotate-90"
      {...props}
    />
  );
}
