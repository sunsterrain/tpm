import { FieldLabel } from "../../shared/ui/FieldLabel.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { SparkleHexagonIcon } from "../../shared/icons/SparkleHexagonIcon.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Text } from "../../shared/ui/Text.jsx";

export function SkillInstallActions(props) {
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

export function SkillHeadingPill(props) {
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

export function GitHubRepoOrFolderLabel(props) {
  return (
    <FieldLabel
      scale="sm"
      weight="medium"
      className="text-slate-800 dark:text-slate-200"
      {...props}
    />
  );
}

export function ReadyToInstallRow(props) {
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

export function SkillPreviewIcon(props) {
  return (
    <SparkleHexagonIcon
      className="w-9 h-9 shrink-0 text-slate-600 dark:text-slate-300 mt-0.5"
      {...props}
    />
  );
}

export function SkillInstallationDialogSidebarIconButton(props) {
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

export function SkillsSelectionItem(props) {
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

export function SkillListIcon(props) {
  return (
    <SparkleHexagonIcon
      className="w-7 h-7 shrink-0 text-slate-600 dark:text-slate-300 mt-0.5"
      {...props}
    />
  );
}

export function SkillSelectionError(props) {
  return <Paragraph mt="3" scale="xs" tone="soft" italic {...props} />;
}
