import { tooltip } from "../../shared/ui/tooltip.ts";
import {
  AttachmentAndImageViewerAttachmentItem,
  AttachmentImageFrame,
  AttachmentImageLoading,
  AttachmentImageWarning,
} from "./AttachmentAndImageViewerElements.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { UploadProgressTile } from "./UploadProgressTile.jsx";
import { AttachmentRemoveButton } from "./AttachmentRemoveButton.jsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";
import { WarningTriangleIcon } from "../../shared/icons/WarningTriangleIcon.jsx";
import { useLingui } from "@lingui/react";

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
}) {
  const { _: translate } = useLingui();
  return (
    <AttachmentAndImageViewerAttachmentItem
      data-element-id="attachment-item"
      data-element-key={attachmentFile.id || metadata.localBlobID}
    >
      <AttachmentImageFrame>
        {isLoading && !src ? (
          <Box fill="slate" fullHeight className="w-[60px]" />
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
          <CloseIcon className="h-3.5 w-3.5" />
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
          <WarningTriangleIcon className="h-4 w-4" />
        </AttachmentImageWarning>
      ) : null}
    </AttachmentAndImageViewerAttachmentItem>
  );
}
