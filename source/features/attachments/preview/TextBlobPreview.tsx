import { useEffect, useState } from "react";
import {
  REMARK_PLUGINS,
  REHYPE_PLUGINS,
  MARKDOWN_COMPONENTS,
} from "../../chat/conversation/MessageRendering.ts";
import { MathRenderer } from "../../../shared/ui/MathRenderer.tsx";
import { formatBytes } from "../../../shared/utils/text.ts";
import { Trans } from "@lingui/react";
import { Highlight } from "../../chat/conversation/Highlight.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { Preformatted } from "../../../shared/ui/Preformatted.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

function TextPreviewScrollArea(props: StackProps) {
  return <Stack minHeightZero grow overflow="auto" fill="page" {...props} />;
}

function TruncatedPreviewNote(props: TextProps) {
  return (
    <Paragraph
      tone="amberInk"
      scale="xs"
      px="4"
      py="2"
      sideLine="bottom"
      className="border-amber-200 bg-amber-50 dark:border-amber-500/30 dark:bg-amber-500/10"
      {...props}
    />
  );
}

function MarkdownPreview(props: StackProps) {
  return <Box prose="small" padding="4" paddingSm="6" breakWords maxWidth="none" {...props} />;
}

function PlainTextPreview(props: TextProps) {
  return (
    <Preformatted
      tone="ink"
      wrapText="keepAndWrap"
      scale="xs"
      padding="4"
      leading="5"
      mono
      flushMargin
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
    <TextPreviewScrollArea>
      {isTruncated ? (
        <TruncatedPreviewNote>
          <Trans
            id="isGAU1"
            /* Showing the first {0}. Download the file to see all of it. */ values={{
              0: formatBytes(1_000_000),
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
    </TextPreviewScrollArea>
  );
}
