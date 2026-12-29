import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Box } from "../../shared/ui/Box.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { IconButton } from "../../shared/ui/IconButton.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { TextAreaField } from "../../shared/ui/TextAreaField.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function SetupConnectorColumn(props: StackProps) {
  return <Column align="start" justify="start" gap="4" growToFill {...props} />;
}

export function McpServersFormatJsonButton(props: ButtonProps) {
  return (
    <Button
      layout="inlineCenter"
      focusRing
      fill="whiteGrayDeep"
      hoverFill="gray"
      rounded="md"
      gap="2"
      scale="sm"
      padding="iconMd"
      position="absolute"
      ms="2"
      focusRingColor="blue"
      edge="top2"
      className="end-2 text-slate-800 dark:text-white shadow active:bg-slate-200 dark:active:bg-slate-700"
      {...props}
    />
  );
}

export function McpServersJsonText({
  errorMessage,
  ...props
}: Omit<FieldProps, "errorMessage"> & { errorMessage: string }) {
  return (
    <TextAreaField
      layout="filled"
      fill="slate"
      rounded="xl"
      padding="x4"
      fullWidth
      text="sm"
      hint="slateLight"
      fullHeight
      mono
      className={joinClassNames(
        "dark:placeholder:text-slate-400 disabled:text-slate-500",
        errorMessage ? "text-red-500" : "text-slate-900 dark:text-white",
      )}
      {...props}
    />
  );
}

export function NoActiveServersNote(props: StackProps) {
  return (
    <Box
      fullWidth
      padding="4"
      rounded="lg"
      textSize="sm"
      textAlign="center"
      tone="slateMuted"
      dashed
      sideLine="thick"
      className="border-slate-300 dark:bg-white/10 dark:border-slate-600"
      {...props}
    />
  );
}

export function McpServersPluginsShortcutButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      layout="inlineRow"
      justify="start"
      gap="2"
      rounded="xl"
      extraClassName="hover:bg-slate-200 dark:hover:bg-white/10 active:bg-slate-300 dark:active:bg-white/20"
      {...props}
    />
  );
}

export function McpServersItem(props: StackProps) {
  return (
    <Stack
      tone="strong"
      fill="slate"
      layout="row"
      align="center"
      justify="between"
      gap="2"
      padding="4"
      rounded="lg"
      bordered
      className="border-slate-300"
      {...props}
    />
  );
}
