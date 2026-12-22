import { ShareIcon } from "../../icons/ShareIcon.jsx";
import { CloseIcon } from "../../icons/CloseIcon.jsx";
import "../SkillArchiveUploader.jsx";
import { formatBytes } from "../../ChatUtilities.jsx";
import { ArchiveDownloadIcon } from "../SkillInstallationDialog.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import * as React from "react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { HiddenInput } from "../../components/common/HiddenInput.jsx";
import { LinkButton } from "../../components/ui/LinkButton.jsx";
export function SkillsZipFileInputView({ file, setFile, disabled }) {
  let { _: _ } = useLingui(),
    inputRef = React.useRef(null),
    [flag, setFlag] = React.useState(false),
    handleClick = () => {
      disabled || inputRef.current?.click();
    },
    callback = (files) => {
      let file2 = files?.[0];
      file2 &&
        (file2.name.toLowerCase().endsWith(".zip") ||
        file2.name.toLowerCase().endsWith(".skill") ||
        file2.type === "application/zip" ||
        file2.name === "SKILL.md"
          ? setFile(file2)
          : toast.error(
              _({
                id: "zAELqR",
              }),
            ));
    };
  return (
    <Column gap="1.5">
      <Text
        scale="sm"
        weight="medium"
        className="text-slate-800 dark:text-slate-200"
      >
        <Trans id="7_5LVU" />
      </Text>
      <HiddenInput
        data-element-id="skills-zip-file-input"
        ref={inputRef}
        type="file"
        accept=".zip,.skill,application/zip,.md,text/markdown"
        disabled={disabled}
        onChange={(event) => callback(event.target.files)}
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
            <Trans id="o-XJ9D" />
          </LinkButton>
          <button
            data-element-id="skills-zip-remove-button"
            type="button"
            onClick={() => setFile(null)}
            disabled={disabled}
            aria-label={_({
              id: "cILfnJ",
            })}
            data-tooltip-id="global"
            data-tooltip-content={_({
              id: "cILfnJ",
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
            disabled || setFlag(true);
          }}
          onDragLeave={() => setFlag(false)}
          onDrop={(event) => {
            event.preventDefault();
            setFlag(false);
            disabled || callback(event.dataTransfer.files);
          }}
          disabled={disabled}
          className={
            "flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-6 transition-colors disabled:opacity-60 " +
            (flag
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
            <Trans id="rOLGwq" />
          </Text>
          <Text scale="xs" tone="soft">
            <Trans id="nSLpIe" />
          </Text>
        </button>
      )}
      <Paragraph scale="xs" tone="soft">
        <Trans
          id="se0G7w"
          components={{
            0: <code />,
          }}
        />
      </Paragraph>
    </Column>
  );
}
