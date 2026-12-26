import { FileDropButton } from "./FileDropButton.jsx";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { ShareIcon } from "../../shared/icons/ShareIcon.jsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";
import { formatBytes } from "../../shared/utils/text.ts";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { useRef } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { HiddenInput } from "../../shared/ui/common/HiddenInput.jsx";
import { SkillSelectionLink } from "./ui/SkillSelectionLink.jsx";
import {
  ChangeRow,
  SkillArchiveIcon,
  SkillFileName,
  SkillsZipRemoveButton,
} from "./SkillFileUploadElements.jsx";

export function SkillFileUpload({ file, setFile, disabled }) {
  const { _ } = useLingui();
  const inputRef = useRef(null);
  const openFilePicker = () => {
    if (!disabled) {
      inputRef.current?.click();
    }
  };
  const selectZipFile = (files) => {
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
