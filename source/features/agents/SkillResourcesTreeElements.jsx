import { Button } from "../../shared/ui/Button.jsx";
import { DocumentIcon } from "../../shared/icons/DocumentIcon.jsx";
import { FolderIcon } from "../../shared/icons/FolderIcon.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Text } from "../../shared/ui/Text.jsx";

export function SkillResourcesDirToggle(props) {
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

export function SkillFolderIcon(props) {
  return (
    <FolderIcon
      className="w-5 h-5 shrink-0 text-slate-500 dark:text-slate-400"
      {...props}
    />
  );
}

export function SkillFolderFileCount(props) {
  return <Text noShrink scale="xs" tone="faint" tabular {...props} />;
}

export function SkillFileRow(props) {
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

export function SkillFileIcon(props) {
  return (
    <DocumentIcon
      className="w-4 h-4 shrink-0 text-slate-400 dark:text-slate-500"
      {...props}
    />
  );
}

export function SkillFileSize(props) {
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

export function SkillTreePanel(props) {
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
