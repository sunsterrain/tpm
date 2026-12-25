import { ShareIcon } from "../../icons/ShareIcon.jsx";
import { CloseIcon } from "../../icons/CloseIcon.jsx";
import "../SkillArchiveUploader.jsx";
import { formatBytes } from "../../ChatUtilities.jsx";
import { ArchiveDownloadIcon } from "../SkillInstallationDialog.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { useRef, useState } from "react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { HiddenInput } from "../../components/common/HiddenInput.jsx";
import { LinkButton } from "../../components/ui/LinkButton.jsx";
export function SkillsZipFileInput({ file, setFile, disabled }) {
  const { _ } = useLingui();
  const inputRef = useRef(null);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const handleClick = () => {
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
      <Text
        scale="sm"
        weight="medium"
        className="text-slate-800 dark:text-slate-200"
      >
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
        <Row
          gap="3"
          rounded="xl"
          bordered
          className="border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5"
          px="3"
          py="2.5"
        >
          <ArchiveDownloadIcon className="w-5 h-5 shrink-0 text-slate-600 dark:text-slate-300" />
          <Stack minZero grow>
            <Paragraph scale="sm" weight="medium" tone="strong" truncate>
              {file.name}
            </Paragraph>
            <Paragraph scale="xs" tone="soft">
              {formatBytes(file.size)}
            </Paragraph>
          </Stack>
          <LinkButton
            data-element-id="skills-zip-change-button"
            type="button"
            onClick={handleClick}
            disabled={disabled}
            variant="linkSoft"
            weight="medium"
            scale="xs"
            className="disabled:opacity-50"
          >
            <Trans id="o-XJ9D" /* Change */ />
          </LinkButton>
          <button
            data-element-id="skills-zip-remove-button"
            type="button"
            onClick={() => setFile(null)}
            disabled={disabled}
            aria-label={_({
              id: "cILfnJ" /* Remove file */,
            })}
            data-tooltip-id="global"
            data-tooltip-content={_({
              id: "cILfnJ" /* Remove file */,
            })}
            className="p-1 rounded-md text-slate-500 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-white/10 disabled:opacity-50"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </Row>
      ) : (
        <button
          data-element-id="skills-zip-choose-button"
          type="button"
          onClick={handleClick}
          onDragOver={(event) => {
            event.preventDefault();
            if (!disabled) {
              setIsDraggingOver(true);
            }
          }}
          onDragLeave={() => setIsDraggingOver(false)}
          onDrop={(event) => {
            event.preventDefault();
            setIsDraggingOver(false);
            if (!disabled) {
              selectZipFile(event.dataTransfer.files);
            }
          }}
          disabled={disabled}
          className={
            "flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-6 transition-colors disabled:opacity-60 " +
            (isDraggingOver
              ? "border-blue-500 bg-blue-50 dark:bg-blue-500/10"
              : "border-slate-300 dark:border-white/15 hover:border-slate-400 dark:hover:border-white/25 bg-slate-50 dark:bg-white/5")
          }
        >
          <ShareIcon className="w-6 h-6 text-slate-500 dark:text-slate-400" />
          <Text
            scale="sm"
            weight="medium"
            className="text-slate-700 dark:text-slate-200"
          >
            <Trans
              id="rOLGwq" /* Click to choose a .skill, .zip, or SKILL.md file */
            />
          </Text>
          <Text scale="xs" tone="soft">
            <Trans id="nSLpIe" /* or drag and drop it here */ />
          </Text>
        </button>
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
