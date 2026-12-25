import { useEffect, useState } from "react";
import "../DocumentPreview.jsx";
import {
  REMARK_PLUGINS,
  REHYPE_PLUGINS,
  MARKDOWN_COMPONENTS,
} from "../MessageRendering.jsx";
import { MathRenderer } from "../MathRenderer.jsx";
import { formatBytes } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";

import { Highlight as SharedHighlight } from "../Highlight.jsx";

import {
  MarkdownPreview,
  PlainTextPreview,
  TextPreviewScrollArea,
  TruncatedPreviewNote,
} from "./TextBlobPreviewElements.jsx";
export function TextBlobPreview({
  blob,
  isMarkdown,
  language,
  onLoad,
  onError,
}) {
  const [blobText, setBlobText] = useState(null);
  const matches = blob.size > 1e6;
  useEffect(() => {
    let isCancelled = false;
    blob
      .slice(0, 1e6)
      .text()
      .then(
        (result) => {
          if (!isCancelled) {
            setBlobText(result);
            onLoad();
          }
        },
        (error) => {
          if (!isCancelled) {
            console.error("Failed to read text attachment:", error);
            onError();
          }
        },
      );
    return () => {
      isCancelled = true;
    };
  }, [blob, onLoad, onError]);
  if (blobText === null) return null;
  const isMissing = !!language && blobText.length <= 2e5;
  const length = blobText.split("\n").length;
  const minWidth = `${0.6 * String(length).length + 1.5}em`;
  return (
    <TextPreviewScrollArea>
      {matches ? (
        <TruncatedPreviewNote>
          <Trans
            id="isGAU1"
            /* Showing the first {0}. Download the file to see all of it. */ values={{
              0: formatBytes(1e6),
            }}
          />
        </TruncatedPreviewNote>
      ) : null}
      {isMarkdown ? (
        <MarkdownPreview>
          <MathRenderer
            remarkPlugins={REMARK_PLUGINS}
            rehypePlugins={REHYPE_PLUGINS}
            components={MARKDOWN_COMPONENTS}
          >
            {blobText}
          </MathRenderer>
        </MarkdownPreview>
      ) : isMissing ? (
        <SharedHighlight
          language={language}
          showLineNumbers={true}
          wrapLongLines={true}
          lineNumberStyle={{
            boxSizing: "border-box",
            minWidth,
            textIndent: 0,
          }}
          lineProps={{
            style: {
              display: "block",
              paddingLeft: minWidth,
              textIndent: `-${minWidth}`,
            },
          }}
          customStyle={{
            lineHeight: "1.25em",
            margin: 0,
            minHeight: "100%",
            borderRadius: 0,
            fontSize: "0.75rem",
          }}
        >
          {blobText}
        </SharedHighlight>
      ) : (
        <PlainTextPreview>{blobText}</PlainTextPreview>
      )}
    </TextPreviewScrollArea>
  );
}
