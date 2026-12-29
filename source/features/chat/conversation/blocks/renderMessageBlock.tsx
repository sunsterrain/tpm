import type { ComponentProps, ReactNode } from "react";

import { ImageContentBlock, ImageBlock } from "../ImageContentBlock.tsx";
import { ToolCodeBlock } from "../../../artifacts/ArtifactCardsAndSearchSources.tsx";
import { AttachmentBlobUrlHook } from "../../../attachments/AttachmentBlobUrlHook.tsx";
import {
  PROVIDER_TOOL_CALL_TYPE,
  PROVIDER_TOOL_CALL_RESULT_TYPE,
} from "../../../providers/ProviderToolConstants.ts";
import { ATTACHMENT_REF_TYPE } from "../../../attachments/AttachmentReferenceResolver.ts";
import { ATTACHMENT_BLOCK_TYPES } from "../../../../shared/constants/ApplicationConstants.ts";
import { Trans } from "@lingui/react";
import { ThinkingBlockView } from "./ThinkingBlockView.tsx";

import { annotateTextWithCitations } from "./messageSources.ts";
import type { Attachment, ContentPart, Message } from "../../../../shared/types";

interface RenderMessageBlockInput {
  message: Message;
  renderTextContent: (
    blockText: string,
    blockKey: string | number | bigint | symbol | undefined,
  ) => ReactNode;
  webSearchSources: any[];
  fileAttachments: Attachment[];
  showThinkingBlock?: boolean;
  getImageProps: (value: any) => Record<string, any>;
}

/**
 * Shows one part of a message, chosen by its type. This is a function and not a component, because
 * the key of each part belongs on the element that is returned.
 */
export function renderMessageBlock(
  block: ContentPart,
  fallbackKey: number,
  {
    message,
    renderTextContent,
    webSearchSources,
    fileAttachments,
    showThinkingBlock,
    getImageProps,
  }: RenderMessageBlockInput,
) {
  if (block.type === "text")
    return renderTextContent(
      block.textAnnotations
        ? annotateTextWithCitations({
            block: block as Attachment,
            webSearchSources,
            fileAttachments,
          })!
        : block.text!,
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
      <div className="w-full">
        <img
          src={block.image_url?.url}
          {...getImageProps({
            src: block.image_url?.url,
            className: "max-w-full rounded-md !my-0",
          })}
        />
      </div>
    );
  if (block.type === "tm_image_file")
    return (
      <div className="w-full">
        <AttachmentBlobUrlHook attachment={block}>
          {({ blobURL }: { blobURL?: string }) => (
            <img
              src={blobURL || (block.metadata?.base64 as string)}
              {...getImageProps({
                src: blobURL || (block.metadata?.base64 as string),
                alt: block.metadata?.alt,
                name: block.metadata?.name,
                className: "max-w-full rounded-md !my-0",
              })}
            />
          )}
        </AttachmentBlobUrlHook>
      </div>
    );
  if (block.type === PROVIDER_TOOL_CALL_TYPE)
    return (
      <ToolCodeBlock
        block={block as Attachment}
        content={message.content}
        key={block.id || fallbackKey}
      />
    );
  if (block.type === PROVIDER_TOOL_CALL_RESULT_TYPE) return null;
  if (ATTACHMENT_BLOCK_TYPES.includes(block.type))
    return (
      <MessageBlocksColumn>
        <ImageBlock block={block} />
      </MessageBlocksColumn>
    );
  return (
    <UnsupportedContentTypeCard key={fallbackKey}>
      <Trans id="Unsupported Content Type" />
    </UnsupportedContentTypeCard>
  );
}

function MessageBlocksColumn(props: ComponentProps<"div">) {
  return (
    <div className="flex flex-col items-start justify-start gap-2 w-full mb-2 mt-1" {...props} />
  );
}

function UnsupportedContentTypeCard(props: ComponentProps<"div">) {
  return (
    <div
      className="bg-gray-100 dark:bg-gray-800 p-2 rounded-md text-xs my-2 w-fit text-gray-500 italic"
      {...props}
    />
  );
}
