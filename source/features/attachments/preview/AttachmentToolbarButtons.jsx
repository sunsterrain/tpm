import { tooltip } from "../../../shared/ui/tooltip.ts";

import { DownloadIcon } from "../../../shared/icons/DownloadIcon.jsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.jsx";
import { ArrowUpRightIcon } from "../../../shared/icons/ArrowUpRightIcon.jsx";
import { CodeFileIcon } from "../../../shared/icons/CodeFileIcon.jsx";
import { EyeIcon } from "../../../shared/icons/EyeIcon.jsx";

import { i18n } from "@lingui/core";

import { BUTTON_BASE_CLASS, TAB_BUTTON_HOVER_CLASS } from "../../../shared/ui/TabButtonStyles.ts";

import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Anchor } from "../../../shared/ui/Anchor.jsx";
import { Button } from "../../../shared/ui/Button.jsx";

const TOOLBAR_BUTTON_CLASS = joinClassNames(BUTTON_BASE_CLASS, TAB_BUTTON_HOVER_CLASS);

/** Switches between the preview and the source text. */
export function AttachmentSourceToggle({ isSourceShown, setIsSourceShown }) {
  const label = isSourceShown
    ? i18n._({
        id: "fsyAH8" /* Show preview */,
      })
    : i18n._({
        id: "Y6SK9K" /* Show source */,
      });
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
      {isSourceShown ? <EyeIcon className="h-4 w-4" /> : <CodeFileIcon className="h-4 w-4" />}
    </button>
  );
}

export function OpenAttachmentInNewTabLink({ href }) {
  return (
    <Anchor
      data-element-id="attachment-viewer-open-new-tab-link"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={i18n._({
        id: "Alx2_L" /* Open in new tab */,
      })}
      {...tooltip(
        i18n._({
          id: "Alx2_L" /* Open in new tab */,
        }),
      )}
      noShrink
      w="9"
      className={TOOLBAR_BUTTON_CLASS}
    >
      <ArrowUpRightIcon className="h-4 w-4" />
    </Anchor>
  );
}

export function DownloadAttachmentButton({ downloadAttachment, isDownloading }) {
  return (
    <Button
      data-element-id="attachment-viewer-download-button"
      type="button"
      onClick={downloadAttachment}
      disabled={isDownloading}
      aria-label={i18n._({
        id: "ueLv9s" /* Download attachment */,
      })}
      {...tooltip(
        i18n._({
          id: "mzI_c-" /* Download */,
        }),
      )}
      noShrink
      fadedWhenDisabled
      w="9"
      className={TOOLBAR_BUTTON_CLASS}
    >
      {isDownloading ? (
        <LoadingSpinner className="h-4 w-4" />
      ) : (
        <DownloadIcon className="h-4 w-4" />
      )}
    </Button>
  );
}
