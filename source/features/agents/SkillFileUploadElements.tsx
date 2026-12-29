import { ArchiveDownloadIcon } from "../../shared/icons/ArchiveDownloadIcon.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function ChangeRow(props: ComponentProps<typeof Row>) {
  return (
    <Row gap="3" rounded="xl" bordered line="slateGlass" fill="mist" px="3" py="2.5" {...props} />
  );
}

export function SkillArchiveIcon(props: ComponentProps<typeof ArchiveDownloadIcon>) {
  return (
    <ArchiveDownloadIcon
      className="w-5 h-5 shrink-0 text-slate-600 dark:text-slate-300"
      {...props}
    />
  );
}

export function SkillFileName(props: TextProps) {
  return <Paragraph scale="sm" weight="medium" tone="strong" truncate {...props} />;
}

export function SkillsZipRemoveButton(props: ButtonProps) {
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
