import { ContentBlock } from "../MessageContent.jsx";
import {
  ArtifactCards,
  ArtifactCardsAndSearchSources,
} from "../../../artifacts/ArtifactCardsAndSearchSources.jsx";
import { ArtifactPreviewAndToolbar } from "../../../artifacts/ArtifactPreviewAndToolbar.jsx";
import { REMARK_PLUGINS, REHYPE_PLUGINS } from "../MessageRendering.js";
import { MathRenderer } from "../../../../shared/ui/MathRenderer.jsx";
import { isHtmlOrMarkdownToolMessage } from "../messages.js";
import { RawContentPreview } from "../../../../shared/ui/RawContentPreview.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../../../shared/ui/Stack.jsx";
import { MessageOneLinePreview, ResultSummary } from "./ResponseBlockElements.jsx";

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
}) {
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
        {(message.pluginResponse?.data || message.content || "").replace(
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
          {message.content.map((block, index) => (
            <ContentBlock block={block} key={index} />
          ))}
        </Stack>
      ) : (
        <RawContentPreview rawContent={rawContent.replace("<<<<<<\n", "").trim()} />
      )}
    </details>
  );
}
