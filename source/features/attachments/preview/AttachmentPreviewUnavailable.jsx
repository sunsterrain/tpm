import { Stack } from "../../../shared/ui/Stack.jsx";
import {
  FileCard,
  AttachmentTypeTile,
  UnsupportedFileTitle,
  UnsupportedFileNote,
} from "./AttachmentViewerPanelElements.jsx";
import { AttachmentTypeIcon } from "../AttachmentTypeIcon.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { i18n } from "@lingui/core";
import { formatBytes } from "../../../shared/utils/text.js";
import { Trans } from "@lingui/react";
import { ThemedButton } from "../../../shared/ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.jsx";
import { DownloadIcon } from "../../../shared/icons/DownloadIcon.jsx";

export function AttachmentPreviewUnavailable({
  attachment,
  title,
  fileTypeLabel,
  metadata,
  isFileLoaded,
  loadStatus,
  openPreview,
  isGlobalViewerOpen,
}) {
  return (
    <Stack
      layout="row"
      minHeightZero
      grow
      align="center"
      justify="center"
      overflow="yAuto"
      fill="slateFaint"
      padding="6"
      extraClassName="dark:bg-white/[0.02]"
    >
      <FileCard>
        <AttachmentTypeTile>
          <AttachmentTypeIcon attachment={attachment} className="h-8 w-8" />
        </AttachmentTypeTile>
        <UnsupportedFileTitle>{title}</UnsupportedFileTitle>
        <Paragraph mt="1" scale="sm" tone="soft">
          {fileTypeLabel ||
            i18n._({
              id: "J2eKUI" /* File */,
            })}
          {metadata.size != null ? (
            <>
              {" · "}
              {formatBytes(metadata.size)}
            </>
          ) : null}
        </Paragraph>
        <UnsupportedFileNote>
          {isFileLoaded ? (
            loadStatus === "error" ? (
              <Trans
                id="PCZK5_" /* Unable to preview this file. Download it to open in another app. */
              />
            ) : (
              <Trans
                id="9K48yf" /* A preview isn’t available for this file type. Download it to open in another app. */
              />
            )
          ) : (
            <Trans
              id="qbtVHf" /* This attachment is unavailable on this device. It may have been deleted or hasn’t synced y... */
            />
          )}
        </UnsupportedFileNote>
        {isFileLoaded ? (
          <ThemedButton
            data-element-id="attachment-viewer-fallback-download-button"
            fullWidth
            mt="5"
            theme="light-slate"
            onClick={openPreview}
            disabled={isGlobalViewerOpen}
          >
            {isGlobalViewerOpen ? (
              <LoadingSpinner className="h-4 w-4" />
            ) : (
              <DownloadIcon className="h-4 w-4" />
            )}
            <Trans id="WcWS__" /* Download file */ />
          </ThemedButton>
        ) : null}
      </FileCard>
    </Stack>
  );
}
