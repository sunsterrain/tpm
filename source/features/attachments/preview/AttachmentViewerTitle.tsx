import { i18n } from "@lingui/core";
import { formatBytes } from "../../../shared/utils/text.ts";
import { Trans } from "@lingui/react";
import type { AttachmentMetadata } from "../../../shared/types";

interface AttachmentViewerTitleProps {
  title: string;
  fileTypeLabel: string;
  isImageAttachmentResult: boolean;
  metadata: AttachmentMetadata;
  isPDF: boolean;
  totalPages: any;
  isPresentation: boolean;
  pageCount: number;
}

export function AttachmentViewerTitle({
  title,
  fileTypeLabel,
  isImageAttachmentResult,
  metadata,
  isPDF,
  totalPages,
  isPresentation,
  pageCount,
}: AttachmentViewerTitleProps) {
  return (
    <div className="flex min-w-0 flex-1 items-baseline gap-2.5">
      <h2 className="min-w-0 truncate text-sm font-semibold" title={title}>
        {title}
      </h2>
      <p className="max-w-[45%] shrink-0 truncate text-xs leading-5 text-slate-500 dark:text-slate-400">
        {fileTypeLabel || (isImageAttachmentResult ? i18n._("Image") : i18n._("File"))}
        {metadata.size != null ? (
          <>
            {" · "}
            {formatBytes(metadata.size)}
          </>
        ) : null}
        {isPDF && totalPages ? (
          <>
            {" "}
            {"· "}
            <Trans
              id="{totalPages, plural, one {# page} other {# pages}}"
              values={{
                totalPages,
              }}
            />
          </>
        ) : null}
        {isPresentation && pageCount ? (
          <>
            {" "}
            {"· "}
            <Trans
              id="{pageCount, plural, one {# slide} other {# slides}}"
              values={{
                pageCount,
              }}
            />
          </>
        ) : null}
        {isImageAttachmentResult && metadata.width && metadata.height ? (
          <>
            {" "}
            {"· "}
            {metadata.width}
            {" × "}
            {metadata.height}
          </>
        ) : null}
      </p>
    </div>
  );
}
