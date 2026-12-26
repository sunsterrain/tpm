import { ImageContentBlock, ImageBlock } from "../ImageContentBlock.jsx";
import { ToolCodeBlock } from "../../../artifacts/ArtifactCardsAndSearchSources.jsx";
import { AttachmentBlobUrlHook } from "../../../attachments/AttachmentBlobUrlHook.jsx";
import {
  PROVIDER_TOOL_CALL_TYPE,
  PROVIDER_TOOL_CALL_RESULT_TYPE,
} from "../../../providers/ProviderToolConstants.js";
import { ATTACHMENT_REF_TYPE } from "../../../attachments/AttachmentReferenceResolver.js";
import { ATTACHMENT_BLOCK_TYPES } from "../../../../shared/constants/ApplicationConstants.js";
import { Trans } from "@lingui/react";
import { ThinkingBlockView } from "./ThinkingBlockView.jsx";
import { Stack } from "../../../../shared/ui/Stack.jsx";
import {
  MessageBlocksColumn,
  UnsupportedContentTypeCard,
} from "./ConversationMessagesElements.jsx";

import { annotateTextWithCitations } from "./messageSources.js";

/**
 * Shows one part of a message, chosen by its type. This is a function and not a component, because
 * the key of each part belongs on the element that is returned.
 */
export function renderMessageBlock(
  block,
  fallbackKey,
  {
    message,
    renderTextContent,
    webSearchSources,
    fileAttachments,
    showThinkingBlock,
    getImageProps,
  },
) {
  if (block.type === "text")
    return renderTextContent(
      block.textAnnotations
        ? annotateTextWithCitations({
            block,
            webSearchSources,
            fileAttachments,
          })
        : block.text,
      fallbackKey,
    );
  if (block.type === "thinking")
    return showThinkingBlock && block.thinking ? (
      <ThinkingBlockView
        durationSeconds={Math.round((block._reasoning_finish - block._reasoning_start) / 1000)}
        renderTextContent={renderTextContent}
        content={block.thinking}
        key={fallbackKey}
      />
    ) : null;
  if (block.type === "tool_use") return null;
  if (block.type === ATTACHMENT_REF_TYPE)
    return <ImageContentBlock attachmentID={block.id} key={block.id || fallbackKey} />;
  if (block.type === "image_url")
    return (
      <Stack fullWidth>
        <img
          src={block.image_url?.url}
          {...getImageProps({
            src: block.image_url?.url,
            className: "max-w-full rounded-md !my-0",
          })}
        />
      </Stack>
    );
  if (block.type === "tm_image_file")
    return (
      <Stack fullWidth>
        <AttachmentBlobUrlHook attachment={block}>
          {({ blobURL }) => (
            <img
              src={blobURL || block.metadata?.base64}
              {...getImageProps({
                src: blobURL || block.metadata?.base64,
                alt: block.metadata?.alt,
                name: block.metadata?.name,
                className: "max-w-full rounded-md !my-0",
              })}
            />
          )}
        </AttachmentBlobUrlHook>
      </Stack>
    );
  if (block.type === PROVIDER_TOOL_CALL_TYPE)
    return <ToolCodeBlock block={block} content={message.content} key={block.id || fallbackKey} />;
  if (block.type === PROVIDER_TOOL_CALL_RESULT_TYPE) return null;
  if (ATTACHMENT_BLOCK_TYPES.includes(block.type))
    return (
      <MessageBlocksColumn>
        <ImageBlock block={block} />
      </MessageBlocksColumn>
    );
  return (
    <UnsupportedContentTypeCard key={fallbackKey}>
      <Trans id="Orqrxx" /* Unsupported Content Type */ />
    </UnsupportedContentTypeCard>
  );
}
