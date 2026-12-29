import type { AttachmentMetadata, Translate } from "../../shared/types";

import { formatBytes } from "../../shared/utils/text.ts";
import { Trans } from "@lingui/react";
import type { ReactNode } from "react";

interface AttachmentDescriptionProps {
  error: boolean;
  errorContent: string;
  fileTypeLabel: boolean;
  isImageAttachmentResult: boolean;
  translate: Translate;
  metadata: AttachmentMetadata;
  showEstimatedCost: boolean | undefined;
  estimatedCost: ReactNode;
}

export function AttachmentDescription({
  error,
  errorContent,
  fileTypeLabel,
  isImageAttachmentResult,
  translate,
  metadata,
  showEstimatedCost,
  estimatedCost,
}: AttachmentDescriptionProps) {
  return (
    <div className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 truncate leading-5">
      {error ? (
        errorContent
      ) : (
        <>
          <span>
            {fileTypeLabel || (isImageAttachmentResult ? translate("Image") : translate("File"))}
          </span>
          {metadata.size != null ? (
            <>
              {" · "}
              {formatBytes(metadata.size)}
            </>
          ) : metadata.characters != null ? (
            <>
              {" "}
              {"·"}{" "}
              <Trans
                id="{0, plural, one {# character} other {# characters}}"
                values={{
                  0: metadata.characters,
                }}
              />
            </>
          ) : null}
          {metadata.numPages ? (
            <>
              {" "}
              {"·"}{" "}
              <Trans
                id="{0, plural, one {# page} other {# pages}}"
                values={{
                  0: metadata.numPages,
                }}
              />
            </>
          ) : null}
        </>
      )}
      {showEstimatedCost && metadata.estimatedTokens ? (
        <>
          {" "}
          {"·"}{" "}
          <Trans
            id="{0, plural, one {~# token} other {~# tokens}}"
            values={{
              0: metadata.estimatedTokens,
            }}
          />
          {estimatedCost ? (
            <span>
              {" ($"}
              {estimatedCost})
            </span>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
