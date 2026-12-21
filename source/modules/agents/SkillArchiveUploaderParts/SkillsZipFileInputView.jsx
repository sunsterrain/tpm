import { ShareIcon } from "../../icons/ShareIcon.jsx";
import { CloseIcon } from "../../icons/CloseIcon.jsx";
import "../SkillArchiveUploader.jsx";
import { formatBytes } from "../../ChatUtilities.jsx";
import { ArchiveDownloadIcon } from "../SkillInstallationDialog.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import * as React from "react";
export function SkillsZipFileInputView({ file, setFile, disabled }) {
  let { _: l } = useLingui(),
    inputRef = React.useRef(null),
    [d, c] = React.useState(false),
    u = () => {
      disabled || inputRef.current?.click();
    },
    g = (e) => {
      let t = e?.[0];
      t &&
        (t.name.toLowerCase().endsWith(".zip") ||
        t.name.toLowerCase().endsWith(".skill") ||
        "application/zip" === t.type ||
        "SKILL.md" === t.name
          ? setFile(t)
          : toast.error(
              l({
                id: "zAELqR",
              }),
            ));
    };
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
        <Trans id="7_5LVU" />
      </span>
      <input
        data-element-id="skills-zip-file-input"
        ref={inputRef}
        type="file"
        accept=".zip,.skill,application/zip,.md,text/markdown"
        disabled={disabled}
        className="hidden"
        onChange={(e) => g(e.target.files)}
      />
      {file ? (
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-3 py-2.5">
          <ArchiveDownloadIcon className="w-5 h-5 shrink-0 text-slate-600 dark:text-slate-300" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
              {file.name}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {formatBytes(file.size)}
            </p>
          </div>
          <button
            data-element-id="skills-zip-change-button"
            type="button"
            onClick={u}
            disabled={disabled}
            className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline disabled:opacity-50"
          >
            <Trans id="o-XJ9D" />
          </button>
          <button
            data-element-id="skills-zip-remove-button"
            type="button"
            onClick={() => setFile(null)}
            disabled={disabled}
            aria-label={l({
              id: "cILfnJ",
            })}
            data-tooltip-id="global"
            data-tooltip-content={l({
              id: "cILfnJ",
            })}
            className="p-1 rounded-md text-slate-500 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-white/10 disabled:opacity-50"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <button
          data-element-id="skills-zip-choose-button"
          type="button"
          onClick={u}
          onDragOver={(e) => {
            e.preventDefault();
            disabled || c(true);
          }}
          onDragLeave={() => c(false)}
          onDrop={(e) => {
            e.preventDefault();
            c(false);
            disabled || g(e.dataTransfer.files);
          }}
          disabled={disabled}
          className={
            "flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-6 transition-colors disabled:opacity-60 " +
            (d
              ? "border-blue-500 bg-blue-50 dark:bg-blue-500/10"
              : "border-slate-300 dark:border-white/15 hover:border-slate-400 dark:hover:border-white/25 bg-slate-50 dark:bg-white/5")
          }
        >
          <ShareIcon className="w-6 h-6 text-slate-500 dark:text-slate-400" />
          <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
            <Trans id="rOLGwq" />
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            <Trans id="nSLpIe" />
          </span>
        </button>
      )}
      <p className="text-xs text-slate-500 dark:text-slate-400">
        <Trans
          id="se0G7w"
          components={{
            0: <code />,
          }}
        />
      </p>
    </div>
  );
}
