import { Button } from "../../shared/ui/Button.tsx";
import { DocumentIcon } from "../../shared/icons/DocumentIcon.tsx";
import { FolderIcon } from "../../shared/icons/FolderIcon.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function SkillResourcesDirToggle(props: ButtonProps) {
  return (
    <Button
      layout="row"
      tone="heading"
      rounded="sm"
      weight="medium"
      fullWidth
      scale="sm"
      py="1.5"
      px="1"
      className="gap-2.5 hover:bg-slate-100 dark:hover:bg-white/5"
      {...props}
    />
  );
}

export function SkillFolderIcon(props: ComponentProps<typeof FolderIcon>) {
  return <FolderIcon className="w-5 h-5 shrink-0 text-slate-500 dark:text-slate-400" {...props} />;
}

export function SkillFolderFileCount(props: TextProps) {
  return <Text noShrink scale="xs" tone="faint" tabular {...props} />;
}

export function SkillFileRow(props: ComponentProps<typeof Row>) {
  return (
    <Row
      fullWidth
      gap="2.5"
      textSize="sm"
      mono
      py="1.5"
      extraClassName="rounded text-slate-700 dark:text-slate-300"
      {...props}
    />
  );
}

export function SkillFileIcon(props: ComponentProps<typeof DocumentIcon>) {
  return (
    <DocumentIcon className="w-4 h-4 shrink-0 text-slate-400 dark:text-slate-500" {...props} />
  );
}

export function SkillFileSize(props: TextProps) {
  return (
    <Text
      tone="slateMuted"
      scale="xs"
      noShrink
      tabular
      className="dark:text-slate-500"
      {...props}
    />
  );
}

export function SkillTreePanel(props: StackProps) {
  return (
    <Stack
      fill="mist"
      padding="3"
      rounded="xl"
      overflow="yAuto"
      scrollbar
      minHeightZero
      fullHeight
      {...props}
    />
  );
}
