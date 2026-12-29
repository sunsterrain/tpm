import {
  AttachmentTitleRow,
  AttachmentTitle,
  AttachmentDetailsText,
} from "./AttachmentViewerPanelElements.tsx";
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
    <AttachmentTitleRow>
      <AttachmentTitle title={title}>{title}</AttachmentTitle>
      <AttachmentDetailsText>
        {fileTypeLabel ||
          (isImageAttachmentResult
            ? i18n._({
                id: "hG89Ed" /* Image */,
              })
            : i18n._({
                id: "J2eKUI" /* File */,
              }))}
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
              id="NsP772"
              /* {totalPages} pages */ values={{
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
              id="o5Fxma"
              /* {pageCount} slides */ values={{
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
      </AttachmentDetailsText>
    </AttachmentTitleRow>
  );
}
