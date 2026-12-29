import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Box } from "../../shared/ui/Box.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function WorkspaceExpandButton(props: ButtonProps) {
  return <Button transition="colors" cursor="default" noShrink noOutline {...props} />;
}

export function WorkspaceTabLabel(props: TextProps) {
  return <Text layout="center" noShrink nowrap fullWidth overflowHidden {...props} />;
}

export function NewChatRow(props: ComponentProps<typeof Row>) {
  return (
    <Row
      justify="start"
      grow
      overflow="xAuto"
      className="fade-right-edge scrollbar-hide sm:block"
      {...props}
    />
  );
}

export function NewChatSection(props: StackProps) {
  return (
    <Stack
      layout="row"
      align="center"
      justify="start"
      gap="1"
      fullWidth
      fullHeight
      pe="5"
      {...props}
    />
  );
}

export function WorkspaceLogoButtonCompactButton({
  alwaysDark,
  ...props
}: Omit<ButtonProps, "alwaysDark"> & { alwaysDark: boolean }) {
  return (
    <Button
      rounded="tenPx"
      layout="rowCenter"
      transition="colors"
      box="9"
      cursor="default"
      noShrink
      noOutline
      className={
        alwaysDark ? "sm:hover:bg-white/20" : "sm:hover:bg-slate-900/20 sm:dark:hover:bg-white/20"
      }
      {...props}
    />
  );
}

export function WorkspaceLogoFrame(props: TextProps) {
  return (
    <Text
      box="7"
      rounded="lg"
      overflowHidden
      shrinkNone
      className="group-hover:hidden"
      {...props}
    />
  );
}

type WorkspaceBarFrameProps = Omit<StackProps, "expandedMode" | "isAlwaysDark"> & {
  expandedMode: boolean;
  isAlwaysDark: boolean;
};

export function WorkspaceBarFrame({
  expandedMode,
  isAlwaysDark,
  ...props
}: WorkspaceBarFrameProps) {
  return (
    <Box
      edges="bottomStart"
      justify="between"
      position="absolute"
      gapX="3"
      gapXMd="4"
      pxMd="1"
      pb="safe"
      pt="0"
      group
      layer="70"
      ps="1"
      pe="2"
      h="var(--workspace-height)"
      w="screen"
      noPrint
      hMd="svh"
      wMd="--workspace-width"
      directionMd="col"
      topMd="0"
      className={joinClassNames(
        "bg-[var(--workspace-color)]",
        expandedMode ? "flex md:py-2 " : "hidden md:flex cursor-e-resize md:pt-2 md:pb-0.5 ",
        isAlwaysDark
          ? "bg-[--workspace-color]"
          : expandedMode
            ? "bg-slate-100 dark:bg-[--workspace-color]"
            : "border-e border-slate-100 dark:border-white/10 bg-white dark:bg-[--main-dark-color] hover:bg-slate-50 dark:hover:bg-[--workspace-color] transition-colors",
      )}
      {...props}
    />
  );
}
