import { Button } from "../../shared/ui/Button.tsx";
import { IconButton } from "../../shared/ui/IconButton.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function UserPanelAvatarButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      rounded="xl"
      layout="inlineCenter"
      gap="1.5"
      padding="icon"
      box="square"
      cursor="default"
      fill="whiteGlassStrong"
      h="11"
      noOutline
      className="md:h-14 px-0.5 md:py-2 flex-col"
      {...props}
    />
  );
}

export function LogoutText(props: TextProps) {
  return (
    <Text
      layout="row"
      box="10"
      tone="whiteFaint"
      rounded="full"
      transition="some"
      justify="center"
      cursor="default"
      hoverFill="whiteGlassPlain"
      className="hover:text-red-500"
      {...props}
    />
  );
}

export function ManageCloudSyncRow(props: ComponentProps<typeof SplitRow>) {
  return (
    <SplitRow
      fullWidth
      tone="whiteSoft"
      rounded="md"
      extraClassName="bg-white/10"
      gap="0"
      {...props}
    />
  );
}

export function UserPanelBackupSyncButton(props: ButtonProps) {
  return (
    <Button
      cursor="default"
      padding="md"
      grow
      align="start"
      hoverFill="white"
      transition="colors"
      rounded="md"
      layout="rowStart"
      gap="2"
      {...props}
    />
  );
}

export function QuickSyncSlot(props: TextProps) {
  return <InlineRow gap="1" h="8" w="10" justify="center" {...props} />;
}
