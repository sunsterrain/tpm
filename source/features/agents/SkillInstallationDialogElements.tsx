import { FieldLabel } from "../../shared/ui/FieldLabel.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { SparkleHexagonIcon } from "../../shared/icons/SparkleHexagonIcon.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { FieldLabelProps } from "../../shared/ui/FieldLabel.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function SkillInstallActions(props: StackProps) {
  return (
    <Stack
      layout="columnReverse"
      line="slateGlass"
      gap="2"
      pt="4"
      borderTop
      responsiveRow
      justifySm="end"
      {...props}
    />
  );
}

export function SkillHeadingPill(props: TextProps) {
  return (
    <Text
      tone="heading"
      layout="inlineRow"
      fill="glassStrong"
      line="slateGlass"
      scale="xs"
      rounded="full"
      px="2"
      py="0.5"
      border
      {...props}
    />
  );
}

export function GitHubRepoOrFolderLabel(props: FieldLabelProps) {
  return (
    <FieldLabel
      scale="sm"
      weight="medium"
      className="text-slate-800 dark:text-slate-200"
      {...props}
    />
  );
}

export function ReadyToInstallRow(props: ComponentProps<typeof Row>) {
  return (
    <Row
      gap="1.5"
      textSize="xs"
      weight="semibold"
      caps
      className="text-green-700 dark:text-green-400"
      mb="3"
      {...props}
    />
  );
}

export function SkillPreviewIcon(props: ComponentProps<typeof SparkleHexagonIcon>) {
  return (
    <SparkleHexagonIcon
      className="w-9 h-9 shrink-0 text-slate-600 dark:text-slate-300 mt-0.5"
      {...props}
    />
  );
}

export function SkillInstallationDialogSidebarIconButton(props: StackProps) {
  return (
    <Stack
      caps
      layout="row"
      align="center"
      gap="1.5"
      textSize="xs"
      weight="semibold"
      className="text-green-700 dark:text-green-400"
      {...props}
    />
  );
}

export function SkillsSelectionItem(props: ComponentProps<typeof Row>) {
  return (
    <Row
      rounded="lg"
      bordered
      line="slateGlass"
      fill="white"
      className="dark:bg-white/[0.04]"
      padding="3"
      align="start"
      gap="3"
      {...props}
    />
  );
}

export function SkillListIcon(props: ComponentProps<typeof SparkleHexagonIcon>) {
  return (
    <SparkleHexagonIcon
      className="w-7 h-7 shrink-0 text-slate-600 dark:text-slate-300 mt-0.5"
      {...props}
    />
  );
}

export function SkillSelectionError(props: TextProps) {
  return <Paragraph mt="3" scale="xs" tone="soft" italic {...props} />;
}
