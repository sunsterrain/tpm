import type { AttachmentMetadata } from "../../shared/types";
import type { Translate } from "../../shared/types";
import { CharactersCard } from "./AttachmentItemElements.tsx";
import { formatBytes } from "../../shared/utils/text.ts";
import { Trans } from "@lingui/react";
import type { ReactNode } from "react";

interface AttachmentDescriptionProps {
  error: boolean;
  errorContent: string;
  fileTypeLabel: boolean;
  isImageAttachmentResult: boolean;
  _: Translate;
  metadata: AttachmentMetadata;
  showEstimatedCost: boolean | undefined;
  estimatedCost: ReactNode;
}

export function AttachmentDescription({
  error,
  errorContent,
  fileTypeLabel,
  isImageAttachmentResult,
  _,
  metadata,
  showEstimatedCost,
  estimatedCost,
}: AttachmentDescriptionProps) {
  return (
    <CharactersCard>
      {error ? (
        errorContent
      ) : (
        <>
          <span>
            {fileTypeLabel ||
              (isImageAttachmentResult
                ? _({
                    id: "hG89Ed" /* Image */,
                  })
                : _({
                    id: "J2eKUI" /* File */,
                  }))}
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
                id="IPXOXm"
                /* {0} characters */ values={{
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
                id="_9PDMB"
                /* {0} pages */ values={{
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
            id="G1lxoh"
            /* ~{0} tokens */ values={{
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
    </CharactersCard>
  );
}
