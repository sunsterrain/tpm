import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Box } from "../../shared/ui/Box.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Field } from "../../shared/ui/Field.tsx";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function AttachmentItemFrame({
  isViewable,
  ...props
}: Omit<StackProps, "isViewable"> & { isViewable: boolean }) {
  return (
    <Stack
      tone="strong"
      fill="glass"
      layout="row"
      align="center"
      gap="3"
      position="relative"
      padding="2"
      rounded="xl"
      bordered
      line="slateLight"
      transition="colors"
      maxWidth="full"
      isolate
      className={joinClassNames(
        "group/attachment dark:border-white/15",
        isViewable &&
          "hover:border-slate-300 hover:bg-slate-50 dark:hover:border-white/25 dark:hover:bg-white/10",
      )}
      {...props}
    />
  );
}

export function AttachmentViewButton(props: ButtonProps) {
  return (
    <Button
      rounded="xl"
      position="absolute"
      outlineOffset
      ring
      layer="10"
      edges="all"
      outlineColor="blueBright"
      outlineWidth="2"
      {...props}
    />
  );
}

export function AttachmentFileTile(props: StackProps) {
  return (
    <Stack
      tone="soft"
      fill="slate"
      layout="row"
      align="center"
      justify="center"
      noShrink
      rounded="lg"
      overflow="hidden"
      h="11"
      w="11"
      {...props}
    />
  );
}

export function AttachmentNameInput(props: FieldProps) {
  return (
    <Field
      rounded="sm"
      fullWidth
      text="sm"
      fill="clear"
      minZero
      lineColor="slate"
      bordered
      className="px-1 py-0.5 outline-none focus:border-blue-500 dark:border-slate-600"
      {...props}
    />
  );
}

export function AttachmentRenameButton(props: ButtonProps) {
  return (
    <Button
      hoverFill="glassSoft"
      rounded="sm"
      padding="icon"
      noShrink
      position="relative"
      layer="20"
      className="text-slate-400 hover:text-slate-700 dark:hover:text-white"
      {...props}
    />
  );
}

export function AttachmentDownloadButton(props: ButtonProps) {
  return <Button tone="soft" hoverTone="body" transition="colors" noShrink ms="1" {...props} />;
}

export function AttachmentPasteAsText(props: ComponentProps<typeof LinkButton>) {
  return (
    <LinkButton
      variant="linkSoft"
      weight="medium"
      scale="xs"
      wrap="nowrap"
      noShrink
      position="relative"
      className="z-20"
      {...props}
    />
  );
}

export function CharactersCard(props: StackProps) {
  return <Box tone="soft" textSize="xs" mt="0.5" truncate leading="5" {...props} />;
}

export function AttachmentWarningMark(props: TextProps) {
  return (
    <Text position="relative" layer="20" noShrink extraClassName="text-amber-500" {...props} />
  );
}
