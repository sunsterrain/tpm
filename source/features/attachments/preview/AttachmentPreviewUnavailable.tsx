import type { ComponentProps, MouseEvent } from "react";

import { AttachmentTypeIcon } from "../AttachmentTypeIcon.tsx";

import { i18n } from "@lingui/core";
import { formatBytes } from "../../../shared/utils/text.ts";
import { Trans } from "@lingui/react";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { DownloadIcon } from "../../../shared/icons/DownloadIcon.tsx";
import type { Attachment, AttachmentMetadata } from "../../../shared/types";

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
    <div className="flex min-h-0 flex-1 items-center justify-center overflow-y-auto bg-slate-50 p-6 dark:bg-white/[0.02]">
      <FileCard>
        <AttachmentTypeTile>
          <AttachmentTypeIcon attachment={attachment} className="h-8 w-8" />
        </AttachmentTypeTile>
        <h3 className="break-words text-base font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {fileTypeLabel || i18n._("File")}
          {metadata.size != null ? (
            <>
              {" · "}
              {formatBytes(metadata.size)}
            </>
          ) : null}
        </p>
        <p className="mt-5 text-sm leading-6 text-slate-500 dark:text-slate-400">
          {isFileLoaded ? (
            loadStatus === "error" ? (
              <Trans id="Unable to preview this file. Download it to open in another app." />
            ) : (
              <Trans id="A preview isn’t available for this file type. Download it to open in another app." />
            )
          ) : (
            <Trans id="This attachment is unavailable on this device. It may have been deleted or hasn’t synced yet." />
          )}
        </p>
        {isFileLoaded ? (
          <ThemedButton
            data-element-id="attachment-viewer-fallback-download-button"
            className="w-full mt-5"
            theme="light-slate"
            onClick={downloadAttachment}
            disabled={isDownloading}
          >
            {isDownloading ? (
              <LoadingSpinner className="h-4 w-4" />
            ) : (
              <DownloadIcon className="w-4 h-4" />
            )}
            <Trans id="Download file" />
          </ThemedButton>
        ) : null}
      </FileCard>
    </div>
  );
}

function FileCard(props: ComponentProps<"div">) {
  return (
    <div
      className="border-slate-200 dark:border-white/10 bg-white dark:bg-zinc-900 w-full p-6 rounded-2xl text-center border max-w-sm"
      {...props}
    />
  );
}

function AttachmentTypeTile(props: ComponentProps<"div">) {
  return (
    <div
      className="text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-white/10 h-16 w-16 flex items-center justify-center rounded-2xl mb-4 mx-auto"
      {...props}
    />
  );
}
