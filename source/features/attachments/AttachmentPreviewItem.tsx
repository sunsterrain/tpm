import { tooltip } from "../../shared/ui/tooltip.ts";
import {
  AttachmentAndImageViewerAttachmentItem,
  AttachmentImageFrame,
  AttachmentImageLoading,
  AttachmentImageWarning,
} from "./AttachmentAndImageViewerElements.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { UploadProgressTile } from "./UploadProgressTile.tsx";
import { AttachmentRemoveButton } from "./AttachmentRemoveButton.tsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { WarningTriangleIcon } from "../../shared/icons/WarningTriangleIcon.tsx";
import { useLingui } from "@lingui/react";
import type { Attachment, AttachmentMetadata, ContentPart } from "../../shared/types";
import type { MouseEventHandler } from "react";

interface AttachmentPreviewItemProps {
  attachmentFile: ContentPart | Attachment;
  metadata: AttachmentMetadata;
  isLoading: boolean | undefined;
  src: string | Blob;
  attachmentName: string;
  getImageProps: (value: {
    src: string | Blob;
    alt: string;
    name: string;
    className: string;
    enabled: boolean;
  }) => Record<string, any>;
  allowPreview: boolean;
  loading: boolean | undefined;
  hasProgress: boolean;
  uploadProgress: any;
  onRemove?: MouseEventHandler<HTMLButtonElement>;
  showError: boolean | undefined;
}

export function AttachmentPreviewItem({
  attachmentFile,
  metadata,
  isLoading,
  src,
  attachmentName,
  getImageProps,
  allowPreview,
  loading,
  hasProgress,
  uploadProgress,
  onRemove,
  showError,
}: AttachmentPreviewItemProps) {
  const { _: translate } = useLingui();
  return (
    <AttachmentAndImageViewerAttachmentItem
      data-element-id="attachment-item"
      data-element-key={attachmentFile.id || metadata.localBlobID}
    >
      <AttachmentImageFrame>
        {isLoading && !src ? (
          <Box fill="slate" fullHeight w="60px" />
        ) : (
          <img
            src={src}
            alt={metadata.alt || attachmentName}
            {...getImageProps({
              src,
              alt: metadata.alt,
              name: attachmentName,
              className: "h-full w-auto min-w-[60px] object-cover",
              enabled: allowPreview && !loading,
            })}
          />
        )}
      </AttachmentImageFrame>
      {loading ? (
        <>
          <AttachmentImageLoading>
            <LoadingSpinner />
          </AttachmentImageLoading>
          {hasProgress ? (
            <UploadProgressTile progress={uploadProgress} attachmentName={attachmentName} />
          ) : null}
        </>
      ) : null}
      {onRemove ? (
        <AttachmentRemoveButton
          type="button"
          onClick={onRemove}
          aria-label={translate({
            id: "HLazKQ" /* Remove {name} */,
            values: {
              name: attachmentName,
            },
          })}
        >
          <CloseIcon size="3.5" />
        </AttachmentRemoveButton>
      ) : null}
      {showError ? (
        <AttachmentImageWarning
          {...tooltip(
            translate({
              id: "YAbrGo" /* This attachment is not synced to the cloud */,
            }),
          )}
        >
          <WarningTriangleIcon size="4" />
        </AttachmentImageWarning>
      ) : null}
    </AttachmentAndImageViewerAttachmentItem>
  );
}
