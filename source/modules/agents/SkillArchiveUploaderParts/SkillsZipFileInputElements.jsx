import { ArchiveDownloadIcon } from "../SkillInstallationDialog.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { Row } from "../../components/ui/Row.jsx";

export function ChangeRow(props) {
  return (
    <Row
      gap="3"
      rounded="xl"
      bordered
      line="slateGlass"
      fill="mist"
      px="3"
      py="2.5"
      {...props}
    />
  );
}

export function SkillArchiveIcon(props) {
  return (
    <ArchiveDownloadIcon
      className="w-5 h-5 shrink-0 text-slate-600 dark:text-slate-300"
      {...props}
    />
  );
}

export function SkillFileName(props) {
  return (
    <Paragraph scale="sm" weight="medium" tone="strong" truncate {...props} />
  );
}

export function SkillsZipRemoveButton(props) {
  return (
    <Button
      tone="soft"
      rounded="md"
      padding="icon"
      fadedWhenDisabled
      className="hover:bg-slate-200 dark:hover:bg-white/10"
      {...props}
    />
  );
}
