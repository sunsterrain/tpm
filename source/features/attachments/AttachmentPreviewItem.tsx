import type { ComponentProps, MouseEventHandler } from "react";

import { tooltip } from "../../shared/ui/tooltip.ts";

import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { UploadProgressTile } from "./UploadProgressTile.tsx";
import { AttachmentRemoveButton } from "./AttachmentRemoveButton.tsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { WarningTriangleIcon } from "../../shared/icons/WarningTriangleIcon.tsx";
import { useLingui } from "@lingui/react";
import type { Attachment, AttachmentMetadata, ContentPart } from "../../shared/types";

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
    <div
      className="flex items-center relative max-w-full isolate group/attachment h-[60px]"
      data-element-id="attachment-item"
      data-element-key={attachmentFile.id || metadata.localBlobID}
    >
      <div className="border-slate-200 dark:border-slate-700 overflow-hidden border h-full rounded-[8px]">
        {isLoading && !src ? (
          <div className="bg-slate-100 dark:bg-white/10 h-full w-[60px]" />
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
      </div>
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
          aria-label={translate("Remove {name}", {
            name: attachmentName,
          })}
        >
          <CloseIcon className="w-3.5 h-3.5" />
        </AttachmentRemoveButton>
      ) : null}
      {showError ? (
        <AttachmentImageWarning
          {...tooltip(translate("This attachment is not synced to the cloud"))}
        >
          <WarningTriangleIcon className="w-4 h-4" />
        </AttachmentImageWarning>
      ) : null}
    </div>
  );
}

function AttachmentImageLoading(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center justify-center absolute text-white z-10 inset-0 rounded-[8px] bg-slate-900/50"
      {...props}
    />
  );
}

function AttachmentImageWarning(props: ComponentProps<"span">) {
  return (
    <span
      className="bg-white dark:bg-zinc-900 bottom-0 end-0 rounded-full p-0.5 absolute z-20 text-amber-500"
      {...props}
    />
  );
}
