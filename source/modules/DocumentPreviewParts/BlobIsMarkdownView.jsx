import * as React from "react";
import { Highlight } from "../DocumentPreview.jsx";
import {
  REMARK_PLUGINS,
  REHYPE_PLUGINS,
  MARKDOWN_COMPONENTS,
} from "../MessageRendering.jsx";
import { MathRenderer } from "../MathRenderer.jsx";
import { formatBytes } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
export function BlobIsMarkdownView({
  blob,
  isMarkdown,
  language,
  onLoad,
  onError,
}) {
  let [o, d] = React.useState(null),
    c = blob.size > 1e6;
  React.useEffect(() => {
    let t = false;
    blob
      .slice(0, 1e6)
      .text()
      .then(
        (e) => {
          if (!t) {
            d(e);
            onLoad();
          }
        },
        (e) => {
          if (!t) {
            console.error("Failed to read text attachment:", e);
            onError();
          }
        },
      );
    return () => {
      t = true;
    };
  }, [blob, onLoad, onError]);
  if (null === o) return null;
  let u = !!language && o.length <= 2e5,
    m = o.split("\n").length,
    f = `${0.6 * String(m).length + 1.5}em`;
  return (
    <div className="min-h-0 flex-1 overflow-auto bg-white dark:bg-zinc-900">
      {c ? (
        <p className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-xs text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
          <Trans
            id="isGAU1"
            values={{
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
            {o}
          </MathRenderer>
        </div>
      ) : u ? (
        <Highlight.U
          language={language}
          showLineNumbers={true}
          wrapLongLines={true}
          lineNumberStyle={{
            boxSizing: "border-box",
            minWidth: f,
            textIndent: 0,
          }}
          lineProps={{
            style: {
              display: "block",
              paddingLeft: f,
              textIndent: `-${f}`,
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
          {o}
        </Highlight.U>
      ) : (
        <pre className="m-0 whitespace-pre-wrap break-words p-4 font-mono text-xs leading-5 text-slate-800 dark:text-slate-200">
          {o}
        </pre>
      )}
    </div>
  );
}
