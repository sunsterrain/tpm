import { type ComponentProps, useEffect, useState } from "react";
import {
  REMARK_PLUGINS,
  REHYPE_PLUGINS,
  MARKDOWN_COMPONENTS,
} from "../../chat/conversation/MessageRendering.ts";
import { MathRenderer } from "../../../shared/ui/MathRenderer.tsx";
import { formatBytes } from "../../../shared/utils/text.ts";
import { Trans } from "@lingui/react";
import { Highlight } from "../../chat/conversation/Highlight.tsx";

function PlainTextPreview(props: ComponentProps<"pre">) {
  return (
    <pre
      className="text-slate-800 dark:text-slate-200 whitespace-pre-wrap break-words text-xs p-4 leading-5 font-mono m-0"
      {...props}
    />
  );
}

interface TextBlobPreviewProps {
  blob: Blob;
  isMarkdown: boolean;
  language: string;
  onLoad: () => void;
  onError: () => void;
}

export function TextBlobPreview({
  blob,
  isMarkdown,
  language,
  onLoad,
  onError,
}: TextBlobPreviewProps) {
  const [blobText, setBlobText] = useState<string | null>(null);
  const isTruncated = blob.size > 1_000_000;
  useEffect(() => {
    let isCancelled = false;
    blob
      .slice(0, 1_000_000)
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
  const canHighlightSyntax = !!language && blobText.length <= 200_000;
  const length = blobText.split("\n").length;
  const minWidth = `${0.6 * String(length).length + 1.5}em`;
  return (
    <div className="min-h-0 flex-1 overflow-auto bg-white dark:bg-zinc-900">
      {isTruncated ? (
        <p className="text-amber-800 dark:text-amber-200 text-xs px-4 py-2 border-b border-amber-200 bg-amber-50 dark:border-amber-500/30 dark:bg-amber-500/10">
          <Trans
            id="Showing the first {0}. Download the file to see all of it."
            values={{
              0: formatBytes(1_000_000),
            }}
          />
        </p>
      ) : null}
      {isMarkdown ? (
        <div className="prose prose-sm dark:prose-invert p-4 sm:p-6 break-words max-w-none">
          <MathRenderer
            remarkPlugins={REMARK_PLUGINS}
            rehypePlugins={REHYPE_PLUGINS}
            components={MARKDOWN_COMPONENTS}
          >
            {blobText}
          </MathRenderer>
        </div>
      ) : canHighlightSyntax ? (
        <Highlight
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
        </Highlight>
      ) : (
        <PlainTextPreview>{blobText}</PlainTextPreview>
      )}
    </div>
  );
}
