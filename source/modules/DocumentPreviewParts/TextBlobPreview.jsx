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
import { Box } from "../components/ui/Box.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Preformatted } from "../components/ui/Preformatted.jsx";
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
    <Stack minHeightZero grow overflow="auto" fill="page">
      {matches ? (
        <Paragraph
          tone="amberInk"
          scale="xs"
          px="4"
          py="2"
          sideLine="bottom"
          className="border-amber-200 bg-amber-50 dark:border-amber-500/30 dark:bg-amber-500/10"
        >
          <Trans
            id="isGAU1"
            /* Showing the first {0}. Download the file to see all of it. */ values={{
              0: formatBytes(1e6),
            }}
          />
        </Paragraph>
      ) : null}
      {isMarkdown ? (
        <Box prose="small" padding="4" paddingSm="6" breakWords maxWidth="none">
          <MathRenderer
            remarkPlugins={REMARK_PLUGINS}
            rehypePlugins={REHYPE_PLUGINS}
            components={MARKDOWN_COMPONENTS}
          >
            {state}
          </MathRenderer>
        </Box>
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
        <Preformatted
          tone="ink"
          wrapText="keepAndWrap"
          scale="xs"
          padding="4"
          leading="5"
          mono
          flushMargin
        >
          {state}
        </Preformatted>
      )}
    </Stack>
  );
}
