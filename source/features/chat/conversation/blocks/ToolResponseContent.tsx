import { ContentBlock } from "../MessageContent.tsx";
import {
  ArtifactCards,
  ArtifactCardsAndSearchSources,
} from "../../../artifacts/ArtifactCardsAndSearchSources.tsx";
import { ArtifactPreviewAndToolbar } from "../../../artifacts/ArtifactPreviewAndToolbar.tsx";
import { REMARK_PLUGINS, REHYPE_PLUGINS } from "../MessageRendering.ts";
import { MathRenderer } from "../../../../shared/ui/MathRenderer.tsx";
import { isHtmlOrMarkdownToolMessage } from "../messages.ts";
import { RawContentPreview } from "../../../../shared/ui/RawContentPreview.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../../../shared/ui/Stack.tsx";
import { MessageOneLinePreview, ResultSummary } from "./ResponseBlockElements.tsx";
import type { Plugin, ContentPart, Message } from "../../../../shared/types";
import type { createMarkdownComponents } from "../markdown/createMarkdownComponents.tsx";
import type { Key } from "react";

interface ToolResponseContentProps {
  message: Message;
  plugin: Plugin;
  rawContent: string;
  components: ReturnType<typeof createMarkdownComponents>;
  artifactsPinned: any;
  artifactVersion: boolean;
  showPinArtifact: boolean;
  onArtifactSelect: (uuid: string) => void;
  onPinArtifact: () => void;
  onShareArtifact: (value: { source: any; inputParams: any }) => void;
}

/** A plugin's result: a pinned artifact, markdown, HTML, cards or plain output. */
export function ToolResponseContent({
  message,
  plugin,
  rawContent,
  components,
  artifactsPinned,
  artifactVersion,
  showPinArtifact,
  onArtifactSelect,
  onPinArtifact,
  onShareArtifact,
}: ToolResponseContentProps) {
  if (showPinArtifact && artifactsPinned && isHtmlOrMarkdownToolMessage(message))
    return (
      <ArtifactCardsAndSearchSources
        plugin={plugin}
        version={artifactVersion}
        onClick={() => onArtifactSelect(message.uuid)}
      />
    );
  if (
    message.format === "markdown" ||
    message.pluginResponse?.type === "render_markdown" ||
    message.pluginResponse?.type === "markdown"
  )
    return (
      <MathRenderer
        remarkPlugins={REMARK_PLUGINS}
        rehypePlugins={REHYPE_PLUGINS}
        components={components}
      >
        {((message.pluginResponse?.data || message.content || "") as string).replace(
          /\{\{FORMAT_NOTE\}\}[\s\S]*\{\{\/FORMAT_NOTE\}\}$/,
          "",
        )}
      </MathRenderer>
    );
  if (
    message.format === "html" ||
    message.pluginResponse?.type === "render_html" ||
    message.pluginResponse?.type === "html"
  )
    return (
      <ArtifactPreviewAndToolbar
        pluginName={message.name}
        data={
          message.pluginResponse?.type === "render_html"
            ? {
                source: message.pluginResponse?.data,
                options: message.pluginResponse?.options,
                inputParams: message.pluginResponse?.inputParams,
              }
            : message.pluginResponse?.data
        }
        onPinArtifact={showPinArtifact ? onPinArtifact : undefined}
        onShareArtifact={onShareArtifact}
      />
    );
  if (message.pluginResponse?.type === "cards")
    return (
      <ArtifactCards
        title={message.pluginResponse?.data?.title}
        cards={message.pluginResponse?.data?.cards}
      />
    );
  return (
    <details>
      <ResultSummary>
        <span>
          <Trans id="RD6AE9" /* Result */ />
        </span>
        <MessageOneLinePreview>
          {typeof message.content == "string" ? message.content : JSON.stringify(message.content)}
        </MessageOneLinePreview>
      </ResultSummary>
      {Array.isArray(message.content) ? (
        <Stack my="4" space="2">
          {message.content.map((block: ContentPart, index: Key) => (
            <ContentBlock block={block} key={index} />
          ))}
        </Stack>
      ) : (
        <RawContentPreview rawContent={rawContent.replace("<<<<<<\n", "").trim()} />
      )}
    </details>
  );
}
