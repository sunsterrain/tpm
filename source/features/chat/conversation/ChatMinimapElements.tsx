import { CenteredRow } from "../../../shared/ui/CenteredRow.tsx";
import { Field } from "../../../shared/ui/Field.tsx";
import { IconButton } from "../../../shared/ui/IconButton.tsx";
import { InlineRow } from "../../../shared/ui/InlineRow.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function MinimapOverlay(props: StackProps) {
  return (
    <Stack
      layout="row"
      align="start"
      justify="center"
      position="fixed"
      layer="40"
      clickThrough
      insetTo="sides"
      className="top-[54px] sm:inset-x-0 sm:top-14 sm:items-start"
      {...props}
    />
  );
}

export function MinimapPanel(props: StackProps) {
  return (
    <Stack
      ringLine="glass"
      layout="column"
      tone="strong"
      fill="popup"
      padding="2"
      rounded="xl"
      overflow="hidden"
      layer="50"
      shadow="lg"
      className="[--anchor-gap:1px] sm:absolute sm:end-2 sm:top-full pointer-events-auto w-[calc(100vw-2rem)] sm:w-80 focus:outline-none max-h-[calc(100vh-100px)]"
      {...props}
    />
  );
}

export function ChatMinimapSearchInput(props: FieldProps) {
  return <Field variant="outlined" scale="wide" rounded="lg" layout="none" {...props} />;
}

export function ChatMinimapContent(props: StackProps) {
  return <Stack py="1" className="-mb-1" overflow="auto" scrollbar {...props} />;
}

export function ChatMinimapMessage(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      variant="toolbar"
      hoverTone="strong"
      tone="slateBody"
      className="dark:text-slate-100"
      rounded="tenPx"
      extraClassName="gap-x-2"
      fullWidth
      align="start"
      layout="row"
      scale="sm"
      cursor="pointer"
      truncate
      {...props}
    />
  );
}

export function UserProfileRow(props: StackProps) {
  return (
    <CenteredRow
      rounded="full"
      overflow="hidden"
      noShrink
      box="6"
      tone="slateMuted"
      fill="slatePlain"
      {...props}
    />
  );
}

export function ChatMinimapUserProfileImage(props: ComponentProps<"img">) {
  return <img className="w-6 h-6 user-avatar object-cover error-fallback-slate" {...props} />;
}

export function MinimapDate(props: TextProps) {
  return (
    <InlineRow
      noShrink
      scale="xs"
      className="self-stretch"
      extraClassName="justify-center"
      {...props}
    />
  );
}
