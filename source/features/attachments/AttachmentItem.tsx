import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";
import { type FieldProps, Field } from "../../shared/ui/Field.tsx";
import type { ComponentProps, MouseEventHandler, ReactNode } from "react";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";

import { tooltip } from "../../shared/ui/tooltip.ts";
import { AttachmentDescription } from "./AttachmentDescription.tsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { DownloadIcon } from "../../shared/icons/DownloadIcon.tsx";
import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.tsx";
import { WarningTriangleIcon } from "../../shared/icons/WarningTriangleIcon.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";

import { AttachmentTypeIcon } from "./AttachmentTypeIcon.tsx";
import { Trans, useLingui } from "@lingui/react";

import { AttachmentRemoveButton } from "./AttachmentRemoveButton.tsx";
import { AttachmentChevron } from "../../shared/ui/icons/AttachmentChevron.tsx";
import { CardTitle } from "../../shared/ui/text/CardTitle.tsx";

import type { ContentPart } from "../../shared/types";
import { UploadProgressTile } from "./UploadProgressTile.tsx";
import { ATTACHMENT_REF_TYPE } from "./AttachmentReferenceResolver.ts";
import { getFileTypeLabel } from "./FileFormatAndMimeUtilities.ts";
import type { AttachmentRenaming } from "./useAttachmentRenaming.ts";

interface AttachmentThumbnailProps {
  loading: boolean | undefined;
  error: boolean;
  thumbnailSrc: string | false | undefined;
  isImage: boolean;
  attachmentFile: any;
}

function AttachmentThumbnail({
  loading,
  error,
  thumbnailSrc,
  isImage,
  attachmentFile,
}: AttachmentThumbnailProps) {
  if (loading) return <LoadingSpinner className="h-5 w-5" />;
  if (error) return <WarningTriangleIcon className="w-5 h-5 text-amber-500" />;
  if (thumbnailSrc)
    return (
      <img
        src={thumbnailSrc}
        alt={""}
        className={`w-full h-full ${isImage ? "object-cover" : "object-contain"} ${isImage ? "" : "p-1"}`}
      />
    );
  return <AttachmentTypeIcon attachment={attachmentFile} className="h-6 w-6" />;
}

interface AttachmentItemProps {
  attachmentFile: ContentPart;
  attachmentName: string;
  isImage: boolean;
  thumbnailSrc: string | false | undefined;
  fullWidth: boolean;
  loading: boolean | undefined;
  uploadProgress: any;
  /** The file itself could not be found. */
  error: boolean | undefined;
  /** The file is only on this device. */
  showError: boolean | undefined;
  showEstimatedCost: boolean | undefined;
  estimatedCost: ReactNode;
  renaming: AttachmentRenaming;
  /** Each of these is left out when the attachment doesn't offer it. */
  onView?: () => void;
  onDownload?: () => void;
  onPasteAsText?: MouseEventHandler<HTMLButtonElement>;
  onRemove?: MouseEventHandler<HTMLButtonElement>;
}

/** An attachment as a small card: icon or thumbnail, name, details and its buttons. */
export function AttachmentItem({
  attachmentFile,
  attachmentName,
  isImage,
  thumbnailSrc,
  fullWidth,
  loading,
  uploadProgress,
  error,
  showError,
  showEstimatedCost,
  estimatedCost,
  renaming,
  onView,
  onDownload,
  onPasteAsText,
  onRemove,
}: AttachmentItemProps) {
  const { _: translate } = useLingui();
  const metadata = attachmentFile.metadata || {};
  const { isRenaming } = renaming;
  const isFromClipboard = metadata.source === "clipboard";
  return (
    <AttachmentItemFrame
      data-element-id="attachment-item"
      data-element-key={attachmentFile.id || metadata.localBlobID}
      className={`${fullWidth ? "w-full" : ""} ${fullWidth ? "" : "w-72"}`}
      isViewable={!!onView}
    >
      {loading && Number.isFinite(uploadProgress) ? (
        <UploadProgressTile
          progress={uploadProgress}
          attachmentName={attachmentName}
          borderRadius={12}
        />
      ) : null}
      {onView ? (
        <AttachmentViewButton
          data-element-id="attachment-view-button"
          type="button"
          aria-label={translate("View {name}", {
            name: attachmentName,
          })}
          onClick={onView}
        />
      ) : null}
      <AttachmentFileTile>
        <AttachmentThumbnail
          loading={loading}
          error={error!}
          thumbnailSrc={thumbnailSrc}
          isImage={isImage}
          attachmentFile={attachmentFile}
        />
      </AttachmentFileTile>
      <div className="min-w-0 flex-1">
        <div className="flex items-center min-w-0 gap-1">
          {isRenaming ? (
            <AttachmentNameInput
              data-element-id="attachment-name-input"
              ref={renaming.inputRef}
              value={renaming.draftName}
              type="text"
              aria-label={translate("Attachment name")}
              onChange={(event) => renaming.setDraftName(event.target.value)}
              onBlur={renaming.finishRenaming}
              onKeyDown={renaming.handleKeyDown}
            />
          ) : (
            <CardTitle title={attachmentName}>{attachmentName}</CardTitle>
          )}
          {isFromClipboard && renaming.canRename && !isRenaming ? (
            <AttachmentRenameButton
              data-element-id="attachment-rename-button"
              type="button"
              onClick={renaming.startRenaming}
              aria-label={translate("Rename attachment")}
              {...tooltip(translate("Rename"))}
            >
              <EditPencilIcon className="w-3.5 h-3.5" />
            </AttachmentRenameButton>
          ) : null}
          {onDownload ? (
            <Button
              className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors shrink-0 ms-1"
              data-element-id="attachment-download-button"
              type="button"
              onClick={onDownload}
              aria-label={translate("Download attachment")}
              {...tooltip(translate("Download"))}
            >
              <DownloadIcon className="w-4 h-4" />
            </Button>
          ) : null}
          {onPasteAsText && isFromClipboard && !isRenaming ? (
            <AttachmentPasteAsText
              data-element-id="attachment-paste-as-text-button"
              type="button"
              onClick={onPasteAsText}
            >
              <Trans id="Paste as text" />
            </AttachmentPasteAsText>
          ) : null}
        </div>
        <AttachmentDescription
          error={error!}
          errorContent={
            attachmentFile.type === ATTACHMENT_REF_TYPE
              ? translate("This attachment was deleted.")
              : translate("Attachment not found on this device.")
          }
          fileTypeLabel={getFileTypeLabel(attachmentFile)}
          isImage={isImage}
          translate={translate}
          metadata={metadata}
          showEstimatedCost={showEstimatedCost}
          estimatedCost={estimatedCost}
        />
      </div>
      {showError ? (
        <span
          className="relative z-20 shrink-0 text-amber-500"
          {...tooltip(translate("This attachment is not synced to the cloud"))}
        >
          <WarningTriangleIcon className="w-4 h-4" />
        </span>
      ) : onView ? (
        <AttachmentChevron />
      ) : null}
      {onRemove ? (
        <AttachmentRemoveButton
          type="button"
          onClick={onRemove}
          aria-label={translate("Remove {name}", {
            name: attachmentName,
          })}
        >
          <CloseIcon className="w-3.5 h-3.5" />
        </AttachmentRemoveButton>
      ) : null}
    </AttachmentItemFrame>
  );
}

function AttachmentItemFrame({
  isViewable,
  className,
  ...props
}: Omit<ComponentProps<"div">, "isViewable"> & { isViewable: boolean }) {
  return (
    <div
      className={`text-slate-900 dark:text-white bg-white dark:bg-white/5 flex items-center gap-3 relative p-2 rounded-xl border border-slate-200 transition-colors max-w-full isolate ${
        joinClassNames(
          "group/attachment dark:border-white/15",
          isViewable &&
            "hover:border-slate-300 hover:bg-slate-50 dark:hover:border-white/25 dark:hover:bg-white/10",
        ) || ""
      } ${className ?? ""}`}
      {...props}
    />
  );
}

function AttachmentViewButton(props: ButtonProps) {
  return (
    <Button
      className="rounded-xl absolute focus-visible:outline-offset-2 focus-visible:outline z-10 inset-0 focus-visible:outline-blue-500 focus-visible:outline-2"
      {...props}
    />
  );
}

function AttachmentFileTile(props: ComponentProps<"div">) {
  return (
    <div
      className="text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-white/10 flex items-center justify-center shrink-0 rounded-lg overflow-hidden h-11 w-11"
      {...props}
    />
  );
}

function AttachmentNameInput(props: FieldProps) {
  return (
    <Field
      className="rounded w-full text-sm bg-transparent min-w-0 border-slate-300 border px-1 py-0.5 outline-none focus:border-blue-500 dark:border-slate-600"
      {...props}
    />
  );
}

function AttachmentRenameButton(props: ButtonProps) {
  return (
    <Button
      className="hover:bg-slate-900/10 dark:hover:bg-white/10 rounded p-1 shrink-0 relative z-20 text-slate-400 hover:text-slate-700 dark:hover:text-white"
      {...props}
    />
  );
}

function AttachmentPasteAsText(props: ComponentProps<typeof LinkButton>) {
  return (
    <LinkButton
      variant="linkSoft"
      className="font-medium text-xs whitespace-nowrap shrink-0 relative z-20"
      {...props}
    />
  );
}
