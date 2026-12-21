import { ShareIcon } from "../../icons/ShareIcon.jsx";
import { CloseIcon } from "../../icons/CloseIcon.jsx";
import "../SkillArchiveUploader.jsx";
import { formatBytes } from "../../ChatUtilities.jsx";
import { ArchiveDownloadIcon } from "../SkillInstallationDialog.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import * as React from "react";
import { HiddenInput } from "../../components/forms/Inputs.jsx";
import {
  MutedCaptionParagraph,
  MutedCaptionText,
} from "../../components/text/Muted.jsx";
import { SkillsZipChangeButton } from "../../components/buttons/SkillsZipChangeButton.jsx";
import { SkillsZipRemoveButton } from "../../components/buttons/SkillsZipRemoveButton.jsx";
export function SkillsZipFileInputView({ file, setFile, disabled }) {
  let { _: _ } = useLingui(),
    inputRef = React.useRef(null),
    [flag, setFlag] = React.useState(false),
    handleClick = () => {
      disabled || inputRef.current?.click();
    },
    callback = (value) => {
      let file2 = value?.[0];
      file2 &&
        (file2.name.toLowerCase().endsWith(".zip") ||
        file2.name.toLowerCase().endsWith(".skill") ||
        "application/zip" === file2.type ||
        "SKILL.md" === file2.name
          ? setFile(file2)
          : toast.error(
              _({
                id: "zAELqR",
              }),
            ));
    };
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
        <Trans id="7_5LVU" />
      </span>
      <HiddenInput
        data-element-id="skills-zip-file-input"
        ref={inputRef}
        type="file"
        accept=".zip,.skill,application/zip,.md,text/markdown"
        disabled={disabled}
        onChange={(event) => callback(event.target.files)}
      />
      {file ? (
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-3 py-2.5">
          <ArchiveDownloadIcon className="w-5 h-5 shrink-0 text-slate-600 dark:text-slate-300" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
              {file.name}
            </p>
            <MutedCaptionParagraph>
              {formatBytes(file.size)}
            </MutedCaptionParagraph>
          </div>
          <SkillsZipChangeButton
            type="button"
            onClick={handleClick}
            disabled={disabled}
          >
            <Trans id="o-XJ9D" />
          </SkillsZipChangeButton>
          <SkillsZipRemoveButton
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
          >
            <CloseIcon className="w-4 h-4" />
          </SkillsZipRemoveButton>
        </div>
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
          <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
            <Trans id="rOLGwq" />
          </span>
          <MutedCaptionText>
            <Trans id="nSLpIe" />
          </MutedCaptionText>
        </button>
      )}
      <MutedCaptionParagraph>
        <Trans
          id="se0G7w"
          components={{
            0: <code />,
          }}
        />
      </MutedCaptionParagraph>
    </div>
  );
}
