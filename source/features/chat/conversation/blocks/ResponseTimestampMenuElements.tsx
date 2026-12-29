import { joinClassNames } from "../../../../shared/utils/joinClassNames.ts";
import { Box } from "../../../../shared/ui/Box.tsx";
import { Button } from "../../../../shared/ui/Button.tsx";
import { MenuPanel } from "../../../../shared/ui/MenuPanel.tsx";
import { MenuTrigger } from "../../../../shared/ui/MenuTrigger.tsx";
import { Stack } from "../../../../shared/ui/Stack.tsx";
import type { ButtonProps } from "../../../../shared/ui/Button.tsx";
import type { MenuPanelProps } from "../../../../shared/ui/MenuPanel.tsx";
import type { MenuTriggerProps } from "../../../../shared/ui/MenuTrigger.tsx";
import type { StackProps } from "../../../../shared/ui/Stack.tsx";

export function TimestampRow({ open, ...props }: Omit<StackProps, "open"> & { open: boolean }) {
  return (
    <Stack
      layout="row"
      align="center"
      justify="center"
      gap="1"
      position="absolute"
      px="1"
      py="1"
      fill="white"
      layer="10"
      clickThrough
      opacity="none"
      edge="end2"
      className={joinClassNames(
        "dark:bg-slate-950 group-hover:opacity-100 group-hover:pointer-events-auto focus-within:opacity-100 focus-within:pointer-events-auto",
        open && "!opacity-100 !pointer-events-auto",
      )}
      {...props}
    />
  );
}

export function TimestampText(props: StackProps) {
  return (
    <Stack
      tone="body"
      layout="row"
      align="center"
      textSize="xs"
      textAlign="center"
      weight="normal"
      fullHeight
      leading="none"
      ps="2.5"
      me="1.5"
      {...props}
    />
  );
}

export function RegenerateMessage(props: ButtonProps) {
  return (
    <Button
      rounded="lg"
      layout="rowCenter"
      transition="all"
      box="9"
      position="relative"
      overflowHidden
      tone="strong"
      disabledOpacity="30"
      className="group/canvas-btn enabled:hover:bg-slate-900/20 enabled:active:bg-slate-900/25 dark:enabled:hover:bg-white/20 dark:enabled:active:bg-white/25"
      {...props}
    />
  );
}

export function EditMessage(props: ButtonProps) {
  return (
    <Button
      rounded="lg"
      layout="rowCenter"
      transition="all"
      box="9"
      overflowHidden
      tone="strong"
      disabledOpacity="30"
      className="enabled:hover:bg-slate-900/20 enabled:active:bg-slate-900/25 dark:enabled:hover:bg-white/20 dark:enabled:active:bg-white/25"
      {...props}
    />
  );
}

export function CopyMessage(props: ButtonProps) {
  return (
    <Button
      variant="menu"
      rounded="lg"
      layout="rowCenter"
      gap="1.5"
      transition="all"
      scale="sm"
      overflowHidden
      h="9"
      {...props}
    />
  );
}

export function MoreActionsMenu(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      variant="menu"
      layout="rowCenter"
      box="9"
      rounded="lg"
      transition="all"
      overflowHidden
      {...props}
    />
  );
}

export function ResponseMoreMenu(props: MenuPanelProps) {
  return <MenuPanel placement="floating" offset="2" layer="50" quiet {...props} />;
}

export function ResponseMenuCard(props: StackProps) {
  return (
    <Box
      fill="popup"
      rounded="xl"
      px="2"
      py="2"
      shadow="md"
      className="ring-1 ring-black/5 dark:ring-white/[15%]"
      {...props}
    />
  );
}

export function ResponseMoreMenuItem(props: any) {
  return (
    <Button
      rounded="lg"
      layout="row"
      fullWidth
      scale="sm"
      padding="slim"
      wrap="nowrap"
      noShrink
      antialiased
      group
      spaceX="2"
      {...props}
    />
  );
}
