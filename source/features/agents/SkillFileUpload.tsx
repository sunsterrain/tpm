import { FileDropButton } from "./FileDropButton.tsx";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { ShareIcon } from "../../shared/icons/ShareIcon.tsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { formatBytes } from "../../shared/utils/text.ts";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { useRef } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { HiddenInput } from "../../shared/ui/common/HiddenInput.tsx";
import { SkillSelectionLink } from "./ui/SkillSelectionLink.tsx";
import { ArchiveDownloadIcon } from "../../shared/icons/ArchiveDownloadIcon.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

function ChangeRow(props: ComponentProps<typeof Row>) {
  return (
    <Row gap="3" rounded="xl" bordered line="slateGlass" fill="mist" px="3" py="2.5" {...props} />
  );
}

function SkillArchiveIcon(props: ComponentProps<typeof ArchiveDownloadIcon>) {
  return (
    <ArchiveDownloadIcon
      className="w-5 h-5 shrink-0 text-slate-600 dark:text-slate-300"
      {...props}
    />
  );
}

function SkillFileName(props: TextProps) {
  return <Paragraph scale="sm" weight="medium" tone="strong" truncate {...props} />;
}

function SkillsZipRemoveButton(props: ButtonProps) {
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

interface SkillFileUploadProps {
  file: File;
  setFile: (file: File | null) => void;
  disabled: boolean;
}

export function SkillFileUpload({ file, setFile, disabled }: SkillFileUploadProps) {
  const { _ } = useLingui();
  const inputRef = useRef<HTMLElement | null>(null);
  const openFilePicker = () => {
    if (!disabled) {
      inputRef.current?.click();
    }
  };
  const selectZipFile = (files: FileList | null) => {
    const file = files?.[0];
    if (file) {
      if (
        file.name.toLowerCase().endsWith(".zip") ||
        file.name.toLowerCase().endsWith(".skill") ||
        file.type === "application/zip" ||
        file.name === "SKILL.md"
      ) {
        setFile(file);
      } else {
        toast.error(
          _({
            id: "zAELqR" /* Please select a .skill, .zip, or SKILL.md file. */,
          }),
        );
      }
    }
  };
  return (
    <Column gap="1.5">
      <Text scale="sm" weight="medium" tone="ink">
        <Trans id="7_5LVU" /* Skill file (.skill, .zip, or SKILL.md) */ />
      </Text>
      <HiddenInput
        data-element-id="skills-zip-file-input"
        ref={inputRef}
        type="file"
        accept=".zip,.skill,application/zip,.md,text/markdown"
        disabled={disabled}
        onChange={(event) => selectZipFile(event.target.files)}
      />
      {file ? (
        <ChangeRow>
          <SkillArchiveIcon />
          <Stack minZero grow>
            <SkillFileName>{file.name}</SkillFileName>
            <Paragraph scale="xs" tone="soft">
              {formatBytes(file.size)}
            </Paragraph>
          </Stack>
          <SkillSelectionLink
            data-element-id="skills-zip-change-button"
            type="button"
            onClick={openFilePicker}
            disabled={disabled}
          >
            <Trans id="o-XJ9D" /* Change */ />
          </SkillSelectionLink>
          <SkillsZipRemoveButton
            data-element-id="skills-zip-remove-button"
            type="button"
            onClick={() => setFile(null)}
            disabled={disabled}
            aria-label={_({
              id: "cILfnJ" /* Remove file */,
            })}
            {...tooltip(
              _({
                id: "cILfnJ" /* Remove file */,
              }),
            )}
          >
            <CloseIcon size="4" />
          </SkillsZipRemoveButton>
        </ChangeRow>
      ) : (
        <FileDropButton
          data-element-id="skills-zip-choose-button"
          onClick={openFilePicker}
          onFilesDropped={selectZipFile}
          disabled={disabled}
        >
          <ShareIcon size="6" tone="slate-500 | slate-400" />
          <Text scale="sm" weight="medium" tone="heading">
            <Trans id="rOLGwq" /* Click to choose a .skill, .zip, or SKILL.md file */ />
          </Text>
          <Text scale="xs" tone="soft">
            <Trans id="nSLpIe" /* or drag and drop it here */ />
          </Text>
        </FileDropButton>
      )}
      <Paragraph scale="xs" tone="soft">
        <Trans
          id="se0G7w"
          /* A standalone SKILL.md file, a single skill in a .skill or .zip archive, or a bundle that c... */ components={{
            0: <code />,
          }}
        />
      </Paragraph>
    </Column>
  );
}
