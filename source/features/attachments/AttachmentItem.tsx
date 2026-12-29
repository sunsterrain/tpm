import { Box } from "../../shared/ui/Box.tsx";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { AttachmentDescription } from "./AttachmentDescription.tsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { DownloadIcon } from "../../shared/icons/DownloadIcon.tsx";
import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.tsx";
import { WarningTriangleIcon } from "../../shared/icons/WarningTriangleIcon.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";

import { AttachmentTypeIcon } from "./AttachmentTypeIcon.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { AttachmentRemoveButton } from "./AttachmentRemoveButton.tsx";
import { AttachmentChevron } from "../../shared/ui/icons/AttachmentChevron.tsx";
import { CardTitle } from "../../shared/ui/text/CardTitle.tsx";
import {
  AttachmentDownloadButton,
  AttachmentFileTile,
  AttachmentItemFrame,
  AttachmentNameInput,
  AttachmentPasteAsText,
  AttachmentRenameButton,
  AttachmentViewButton,
  AttachmentWarningMark,
} from "./AttachmentItemElements.tsx";
import type { AttachmentMetadata, Translate } from "../../shared/types";
import type {
  Dispatch,
  ElementType,
  FocusEvent,
  KeyboardEvent,
  MouseEventHandler,
  ReactNode,
  RefObject,
  SetStateAction,
} from "react";

interface AttachmentThumbnailProps {
  loading: boolean | undefined;
  error: boolean;
  thumbnailSrc: string;
  isImageAttachmentResult: boolean;
  attachmentFile: any;
}

function AttachmentThumbnail({
  loading,
  error,
  thumbnailSrc,
  isImageAttachmentResult,
  attachmentFile,
}: AttachmentThumbnailProps) {
  if (loading) return <LoadingSpinner className="h-5 w-5" />;
  if (error) return <WarningTriangleIcon size="5" className="text-amber-500" />;
  if (thumbnailSrc)
    return (
      <Box
        as="img"
        src={thumbnailSrc}
        alt={""}
        fullWidth
        fullHeight
        fit={isImageAttachmentResult ? "cover" : "contain"}
        padding={isImageAttachmentResult ? undefined : "1"}
      />
    );
  return <AttachmentTypeIcon attachment={attachmentFile} className="h-6 w-6" />;
}

interface AttachmentItemProps {
  attachmentFile: any;
  metadata: AttachmentMetadata;
  fullWidth: boolean;
  isViewable: boolean;
  loading: boolean | undefined;
  hasProgress: boolean;
  ProgressNameView: ElementType<any>;
  uploadProgress: any;
  attachmentName: string;
  _: Translate;
  onViewAttachment: (value: {
    attachment: string | { metadata?: { memoryBlobURL?: string } | null };
  }) => void;
  error: boolean | undefined;
  thumbnailSrc: string;
  isImageAttachmentResult: boolean;
  isRenaming: boolean;
  inputRef: RefObject<HTMLInputElement | null>;
  metadataName: string;
  setMetadataName: Dispatch<SetStateAction<string>>;
  handleBlur: (event: FocusEvent<any>) => void;
  handleKeyDown: (event: KeyboardEvent<any>) => void;
  onRename?: (name: string) => void;
  startRenaming: MouseEventHandler<HTMLButtonElement>;
  showDownload: boolean;
  handleAppendChild: (value: { blobURL: string }) => void;
  blobURL: string;
  showPasteAsText: boolean;
  onPasteAsText?: MouseEventHandler<HTMLButtonElement>;
  errorContent: string;
  fileTypeLabel: boolean;
  showEstimatedCost: boolean | undefined;
  estimatedCost: ReactNode;
  showError: boolean | undefined;
  onRemove?: MouseEventHandler<HTMLButtonElement>;
}

export function AttachmentItem({
  attachmentFile,
  metadata,
  fullWidth,
  isViewable,
  loading,
  hasProgress,
  ProgressNameView,
  uploadProgress,
  attachmentName,
  _,
  onViewAttachment,
  error,
  thumbnailSrc,
  isImageAttachmentResult,
  isRenaming,
  inputRef,
  metadataName,
  setMetadataName,
  handleBlur,
  handleKeyDown,
  onRename,
  startRenaming,
  showDownload,
  handleAppendChild,
  blobURL,
  showPasteAsText,
  onPasteAsText,
  errorContent,
  fileTypeLabel,
  showEstimatedCost,
  estimatedCost,
  showError,
  onRemove,
}: AttachmentItemProps) {
  return (
    <AttachmentItemFrame
      data-element-id="attachment-item"
      data-element-key={attachmentFile.id || metadata.localBlobID}
      fullWidth={fullWidth}
      w={fullWidth ? undefined : "72"}
      isViewable={isViewable}
    >
      {loading && hasProgress ? (
        <ProgressNameView progress={uploadProgress} name={attachmentName} borderRadius={12} />
      ) : null}
      {isViewable ? (
        <AttachmentViewButton
          data-element-id="attachment-view-button"
          type="button"
          aria-label={_({
            id: "9_euHO" /* View {name} */,
            values: {
              name: attachmentName,
            },
          })}
          onClick={() =>
            onViewAttachment({
              attachment: attachmentFile,
            })
          }
        />
      ) : null}
      <AttachmentFileTile>
        <AttachmentThumbnail
          loading={loading}
          error={error!}
          thumbnailSrc={thumbnailSrc}
          isImageAttachmentResult={isImageAttachmentResult}
          attachmentFile={attachmentFile}
        />
      </AttachmentFileTile>
      <Stack minZero grow>
        <Row minZero gap="1">
          {isRenaming ? (
            <AttachmentNameInput
              data-element-id="attachment-name-input"
              ref={inputRef}
              value={metadataName}
              type="text"
              aria-label={_({
                id: "wjocwa" /* Attachment name */,
              })}
              onChange={(event) => setMetadataName(event.target.value)}
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
            />
          ) : (
            <CardTitle title={attachmentName}>{attachmentName}</CardTitle>
          )}
          {metadata.source === "clipboard" && onRename && !isRenaming ? (
            <AttachmentRenameButton
              data-element-id="attachment-rename-button"
              type="button"
              onClick={startRenaming}
              aria-label={_({
                id: "GHIVqM" /* Rename attachment */,
              })}
              {...tooltip(
                _({
                  id: "2wxgft" /* Rename */,
                }),
              )}
            >
              <EditPencilIcon size="3.5" />
            </AttachmentRenameButton>
          ) : null}
          {showDownload ? (
            <AttachmentDownloadButton
              data-element-id="attachment-download-button"
              type="button"
              onClick={() =>
                handleAppendChild({
                  blobURL,
                })
              }
              aria-label={_({
                id: "ueLv9s" /* Download attachment */,
              })}
              {...tooltip(
                _({
                  id: "mzI_c-" /* Download */,
                }),
              )}
            >
              <DownloadIcon size="4" />
            </AttachmentDownloadButton>
          ) : null}
          {showPasteAsText && onPasteAsText && metadata.source === "clipboard" && !isRenaming ? (
            <AttachmentPasteAsText
              data-element-id="attachment-paste-as-text-button"
              type="button"
              onClick={onPasteAsText}
            >
              <Trans id="U42vrt" /* Paste as text */ />
            </AttachmentPasteAsText>
          ) : null}
        </Row>
        <AttachmentDescription
          error={error!}
          errorContent={errorContent}
          fileTypeLabel={fileTypeLabel}
          isImageAttachmentResult={isImageAttachmentResult}
          _={_}
          metadata={metadata}
          showEstimatedCost={showEstimatedCost}
          estimatedCost={estimatedCost}
        />
      </Stack>
      {showError ? (
        <AttachmentWarningMark
          {...tooltip(
            _({
              id: "YAbrGo" /* This attachment is not synced to the cloud */,
            }),
          )}
        >
          <WarningTriangleIcon size="4" />
        </AttachmentWarningMark>
      ) : isViewable ? (
        <AttachmentChevron />
      ) : null}
      {onRemove ? (
        <AttachmentRemoveButton
          type="button"
          onClick={onRemove}
          aria-label={_({
            id: "HLazKQ" /* Remove {name} */,
            values: {
              name: attachmentName,
            },
          })}
        >
          <CloseIcon size="3.5" />
        </AttachmentRemoveButton>
      ) : null}
    </AttachmentItemFrame>
  );
}
