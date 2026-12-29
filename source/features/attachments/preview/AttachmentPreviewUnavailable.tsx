import { Stack } from "../../../shared/ui/Stack.tsx";
import {
  FileCard,
  AttachmentTypeTile,
  UnsupportedFileTitle,
  UnsupportedFileNote,
} from "./AttachmentViewerPanelElements.tsx";
import { AttachmentTypeIcon } from "../AttachmentTypeIcon.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { i18n } from "@lingui/core";
import { formatBytes } from "../../../shared/utils/text.ts";
import { Trans } from "@lingui/react";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { DownloadIcon } from "../../../shared/icons/DownloadIcon.tsx";
import type { Attachment, AttachmentMetadata } from "../../../shared/types";
import type { MouseEvent } from "react";

interface AttachmentPreviewUnavailableProps {
  attachment: Attachment | undefined;
  title: string;
  fileTypeLabel: string;
  metadata: AttachmentMetadata;
  isFileLoaded: boolean;
  loadStatus: string;
  downloadAttachment: (event: MouseEvent<any>) => void;
  isDownloading: boolean;
}

export function AttachmentPreviewUnavailable({
  attachment,
  title,
  fileTypeLabel,
  metadata,
  isFileLoaded,
  loadStatus,
  downloadAttachment,
  isDownloading,
}: AttachmentPreviewUnavailableProps) {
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
            onClick={downloadAttachment}
            disabled={isDownloading}
          >
            {isDownloading ? <LoadingSpinner className="h-4 w-4" /> : <DownloadIcon size="4" />}
            <Trans id="WcWS__" /* Download file */ />
          </ThemedButton>
        ) : null}
      </FileCard>
    </Stack>
  );
}
