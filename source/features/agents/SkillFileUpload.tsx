import { FileDropButton } from "./FileDropButton.tsx";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { ShareIcon } from "../../shared/icons/ShareIcon.tsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { formatBytes } from "../../shared/utils/text.ts";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { useRef, type ComponentProps } from "react";

import { HiddenInput } from "../../shared/ui/common/HiddenInput.tsx";
import { SkillSelectionLink } from "./ui/SkillSelectionLink.tsx";
import { ArchiveDownloadIcon } from "../../shared/icons/ArchiveDownloadIcon.tsx";
import { Button } from "../../shared/ui/Button.tsx";

function ChangeRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-3 py-2.5"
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
  const { _: translate } = useLingui();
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
        toast.error(translate("Please select a .skill, .zip, or SKILL.md file."));
      }
    }
  };
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
        <Trans id="Skill file (.skill, .zip, or SKILL.md)" />
      </span>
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
          <ArchiveDownloadIcon className="w-5 h-5 shrink-0 text-slate-600 dark:text-slate-300" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
              {file.name}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{formatBytes(file.size)}</p>
          </div>
          <SkillSelectionLink
            data-element-id="skills-zip-change-button"
            type="button"
            onClick={openFilePicker}
            disabled={disabled}
          >
            <Trans id="Change" />
          </SkillSelectionLink>
          <Button
            className="text-slate-500 dark:text-slate-400 rounded-md p-1 disabled:opacity-50 hover:bg-slate-200 dark:hover:bg-white/10"
            data-element-id="skills-zip-remove-button"
            type="button"
            onClick={() => setFile(null)}
            disabled={disabled}
            aria-label={translate("Remove file")}
            {...tooltip(translate("Remove file"))}
          >
            <CloseIcon className="w-4 h-4" />
          </Button>
        </ChangeRow>
      ) : (
        <FileDropButton
          data-element-id="skills-zip-choose-button"
          onClick={openFilePicker}
          onFilesDropped={selectZipFile}
          disabled={disabled}
        >
          <ShareIcon className="w-6 h-6 text-slate-500 dark:text-slate-400" />
          <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
            <Trans id="Click to choose a .skill, .zip, or SKILL.md file" />
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            <Trans id="or drag and drop it here" />
          </span>
        </FileDropButton>
      )}
      <p className="text-xs text-slate-500 dark:text-slate-400">
        <Trans
          id="A standalone SKILL.md file, a single skill in a .skill or .zip archive, or a bundle that contains a <0>skills/</0> folder or multiple skill subfolders."
          components={{
            0: <code />,
          }}
        />
      </p>
    </div>
  );
}
