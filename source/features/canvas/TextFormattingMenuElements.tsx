import { Button } from "../../shared/ui/Button.tsx";
import { MenuPanel } from "../../shared/ui/MenuPanel.tsx";
import { MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { MenuPanelProps } from "../../shared/ui/MenuPanel.tsx";
import type { MenuTriggerProps } from "../../shared/ui/MenuTrigger.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function TextFormattingMenuButton(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      focusOutline="blueStrong"
      layout="row"
      rounded="md"
      weight="medium"
      gap="1"
      scale="sm"
      fadedWhenDisabled
      h="9"
      px="1.5"
      className="enabled:hover:bg-gray-200 dark:enabled:hover:bg-zinc-700 data-[open]:bg-gray-200 dark:data-[open]:bg-zinc-700"
      {...props}
    />
  );
}

export function InsertMenuPanel(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="editor"
      rounded="md"
      padding="1"
      offset="1"
      layer="80"
      scroll="y"
      className="max-w-[calc(100vw-2rem)] overscroll-contain [--anchor-max-height:60dvh]"
      {...props}
    />
  );
}

export function InsertMenuSectionLabel(props: StackProps) {
  return <Stack px="2" py="1.5" textSize="xs" weight="medium" tone="grayMuted" {...props} />;
}

export function InsertMenuSymbol(props: TextProps) {
  return <Text className="w-4" noShrink scale="xs" weight="medium" {...props} />;
}

export function InsertMenuButton({
  active,
  ...props
}: Omit<ButtonProps, "active"> & { active: boolean }) {
  return (
    <Button
      rounded="sm"
      layout="row"
      gap="2"
      fullWidth
      scale="sm"
      padding="slim"
      align="start"
      tone="grayStrongSoft"
      className={active ? "bg-gray-100 dark:bg-zinc-700" : ""}
      {...props}
    />
  );
}

export function FormattingMenuGroup({
  separated,
  ...props
}: Omit<ComponentProps<"div">, "separated"> & { separated: number }) {
  return (
    <div
      className={separated ? "mt-1 border-t border-gray-200 pt-1 dark:border-gray-700" : ""}
      {...props}
    />
  );
}
