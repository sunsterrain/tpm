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
import { Stack } from "../components/ui/Stack.jsx";
import { Highlight as SharedHighlight } from "../Highlight.jsx";
export function TextBlobPreview({
  blob,
  isMarkdown,
  language,
  onLoad,
  onError,
}) {
  const [state, setState] = useState(null);
  const matches = blob.size > 1e6;
  useEffect(() => {
    let isCancelled = false;
    blob
      .slice(0, 1e6)
      .text()
      .then(
        (result) => {
          if (!isCancelled) {
            setState(result);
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
  if (state === null) return null;
  const isMissing = !!language && state.length <= 2e5;
  const length = state.split("\n").length;
  const text = `${0.6 * String(length).length + 1.5}em`;
  return (
    <Stack
      minHeightZero
      grow
      overflow="auto"
      className="bg-white dark:bg-zinc-900"
    >
      {matches ? (
        <p className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-xs text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
          <Trans
            id="isGAU1"
            /* Showing the first {0}. Download the file to see all of it. */ values={{
              0: formatBytes(1e6),
            }}
          />
        </p>
      ) : null}
      {isMarkdown ? (
        <div className="prose prose-sm max-w-none break-words p-4 dark:prose-invert sm:p-6">
          <MathRenderer
            remarkPlugins={REMARK_PLUGINS}
            rehypePlugins={REHYPE_PLUGINS}
            components={MARKDOWN_COMPONENTS}
          >
            {state}
          </MathRenderer>
        </div>
      ) : isMissing ? (
        <SharedHighlight
          language={language}
          showLineNumbers={true}
          wrapLongLines={true}
          lineNumberStyle={{
            boxSizing: "border-box",
            minWidth: text,
            textIndent: 0,
          }}
          lineProps={{
            style: {
              display: "block",
              paddingLeft: text,
              textIndent: `-${text}`,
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
          {state}
        </SharedHighlight>
      ) : (
        <pre className="m-0 whitespace-pre-wrap break-words p-4 font-mono text-xs leading-5 text-slate-800 dark:text-slate-200">
          {state}
        </pre>
      )}
    </Stack>
  );
}
