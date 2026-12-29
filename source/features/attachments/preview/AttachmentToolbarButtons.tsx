import { tooltip } from "../../../shared/ui/tooltip.ts";

import { DownloadIcon } from "../../../shared/icons/DownloadIcon.tsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { ArrowUpRightIcon } from "../../../shared/icons/ArrowUpRightIcon.tsx";
import { CodeFileIcon } from "../../../shared/icons/CodeFileIcon.tsx";
import { EyeIcon } from "../../../shared/icons/EyeIcon.tsx";

import { i18n } from "@lingui/core";

import { BUTTON_BASE_CLASS, TAB_BUTTON_HOVER_CLASS } from "../../../shared/ui/TabButtonStyles.ts";

import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

import { Button } from "../../../shared/ui/Button.tsx";
import type { Dispatch, MouseEventHandler, SetStateAction } from "react";

const TOOLBAR_BUTTON_CLASS = joinClassNames(BUTTON_BASE_CLASS, TAB_BUTTON_HOVER_CLASS);

interface AttachmentSourceToggleProps {
  isSourceShown: boolean;
  setIsSourceShown: Dispatch<SetStateAction<boolean>>;
}

/** Switches between the preview and the source text. */
export function AttachmentSourceToggle({
  isSourceShown,
  setIsSourceShown,
}: AttachmentSourceToggleProps) {
  const label = isSourceShown ? i18n._("Show preview") : i18n._("Show source");
  return (
    <button
      data-element-id="attachment-viewer-source-toggle-button"
      type="button"
      onClick={() => setIsSourceShown((wasShown) => !wasShown)}
      aria-pressed={isSourceShown}
      aria-label={label}
      {...tooltip(label)}
      className={joinClassNames(TOOLBAR_BUTTON_CLASS, "w-9 shrink-0")}
    >
      {isSourceShown ? <EyeIcon className="w-4 h-4" /> : <CodeFileIcon className="w-4 h-4" />}
    </button>
  );
}

export function OpenAttachmentInNewTabLink({ href }: { href: string }) {
  return (
    <a
      data-element-id="attachment-viewer-open-new-tab-link"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={i18n._("Open in new tab")}
      {...tooltip(i18n._("Open in new tab"))}
      className={`shrink-0 w-9 ${TOOLBAR_BUTTON_CLASS ?? ""}`}
    >
      <ArrowUpRightIcon className="w-4 h-4" />
    </a>
  );
}

interface DownloadAttachmentButtonProps {
  downloadAttachment: MouseEventHandler<HTMLButtonElement>;
  isDownloading: boolean;
}

export function DownloadAttachmentButton({
  downloadAttachment,
  isDownloading,
}: DownloadAttachmentButtonProps) {
  return (
    <Button
      data-element-id="attachment-viewer-download-button"
      type="button"
      onClick={downloadAttachment}
      disabled={isDownloading}
      aria-label={i18n._("Download attachment")}
      {...tooltip(i18n._("Download"))}
      className={joinClassNames("shrink-0 disabled:opacity-50 w-9", TOOLBAR_BUTTON_CLASS)}
    >
      {isDownloading ? (
        <LoadingSpinner className="h-4 w-4" />
      ) : (
        <DownloadIcon className="w-4 h-4" />
      )}
    </Button>
  );
}
