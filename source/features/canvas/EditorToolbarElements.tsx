import { Button } from "../../shared/ui/Button.tsx";
import { MenuPanel } from "../../shared/ui/MenuPanel.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { MenuPanelProps } from "../../shared/ui/MenuPanel.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function ToolbarFieldset(props: ComponentProps<"fieldset">) {
  return <fieldset className="sticky top-0 start-0 z-20 min-w-0" {...props} />;
}

export function RewriteSection(props: StackProps) {
  return (
    <Stack
      layout="column"
      fill="page"
      justify="center"
      position="relative"
      borderBottom
      line="light"
      className="min-h-[44px]"
      {...props}
    />
  );
}

export function RichEditorSection(props: StackProps) {
  return (
    <Stack
      layout="row"
      noShrink
      rounded="md"
      overflow="hidden"
      bordered
      line="medium"
      ms="auto"
      h="9"
      className="dark:border-gray-500"
      {...props}
    />
  );
}

export function RichEditorButton(props: ButtonProps) {
  return (
    <Button
      padding="chip"
      scale="xs"
      wrap="nowrap"
      hoverFill="toolbar"
      weight="semibold"
      extraClassName="disabled:opacity-50"
      {...props}
    />
  );
}

export function CopyMarkdownMenu(props: Omit<MenuPanelProps, "anchor"> & { anchor?: any }) {
  return (
    <MenuPanel
      surface="divided"
      rounded="md"
      offset="2"
      layer="70"
      grow="topEnd"
      scroll="hidden"
      {...props}
    />
  );
}

export function EditorOptionButton(props: ButtonProps) {
  return (
    <Button
      weight="normal"
      gap="2"
      fullWidth
      scale="sm"
      padding="cozy"
      align="start"
      cursor="pointer"
      wrap="nowrap"
      disabledCursor
      focusRow="gray"
      fadedWhenDisabled
      {...props}
    />
  );
}

export function DoneButton(props: ButtonProps) {
  return <Button variant="primaryFlat" weight="semibold" scale="xs" padding="narrow" {...props} />;
}
