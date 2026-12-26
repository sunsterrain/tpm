import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Box } from "../../shared/ui/Box.jsx";
import { Button } from "../../shared/ui/Button.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { IconButton } from "../../shared/ui/IconButton.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { TextAreaField } from "../../shared/ui/TextAreaField.jsx";

export function SetupConnectorColumn(props) {
  return <Column align="start" justify="start" gap="4" growToFill {...props} />;
}

export function McpServersFormatJsonButton(props) {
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

export function McpServersJsonText({ errorMessage, ...props }) {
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

export function NoActiveServersNote(props) {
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

export function McpServersPluginsShortcutButton(props) {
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

export function McpServersItem(props) {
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
