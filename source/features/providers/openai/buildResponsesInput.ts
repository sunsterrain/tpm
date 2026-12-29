import type { BlobStorageController } from "../../chat/generation/generatorTypes.ts";
import type { Attachment, ContentPart, Message } from "../../../shared/types";
import { responsesItemAllowedFields } from "./responsesItemAllowedFields.ts";
import { responsesMessageAllowedFields } from "./responsesMessageAllowedFields.ts";
import {
  filterResponsesContentParts,
  responsesContentTypesByRole,
} from "./filterResponsesContentParts.ts";
import { getResponsesOutputItemId } from "./getResponsesOutputItemId.ts";
import {
  PROVIDER_TOOL_CALL_TYPE,
  PROVIDER_TOOL_IDS,
  PROVIDER_TOOL_CALL_RESULT_TYPE,
} from "../ProviderToolConstants.ts";
import { SYNCABLE_BLOCK_TYPES } from "../../../shared/constants/ApplicationConstants.ts";
import { joinTextParts } from "../../chat/generation/ContextWindowTruncation.ts";
import { formatAttachmentDescription } from "../../attachments/AttachmentPromptFormatter.ts";
import { parseAttachmentWithCache } from "../../attachments/AttachmentTextExtraction.ts";
import { omitAnimatedGifImage } from "./OpenAIChatCompletionsAdapter.ts";
import { summarizeAttachmentSizes } from "../../attachments/attachmentUploads.ts";
import { metrics } from "@sentry/browser";
import * as Lodash from "lodash";

function sortByOutputOrder({ items, outputOrder }: { items: any[]; outputOrder: any[] }) {
  if (!Array.isArray(outputOrder) || outputOrder.length === 0) return items;
  const outputIndexes = new Map<any, any>();
  outputOrder.forEach((message, index) => {
    const responsesOutputItemId = getResponsesOutputItemId(message);
    if (responsesOutputItemId && !outputIndexes.has(responsesOutputItemId)) {
      outputIndexes.set(responsesOutputItemId, index);
    }
  });
  return [...items].sort(
    (left, right) =>
      (outputIndexes.get(left.id) ?? Infinity) - (outputIndexes.get(right.id) ?? Infinity),
  );
}

function splitProviderToolBlocks(message: Message) {
  if (
    !Array.isArray(message.content) ||
    !message.content.some((part: ContentPart) => part.type === PROVIDER_TOOL_CALL_TYPE)
  )
    return [message];
  const inputItems = [];
  let content = [];
  for (const block of message.content) {
    if (block.type === PROVIDER_TOOL_CALL_TYPE) {
      if (block.name !== PROVIDER_TOOL_IDS.OPENAI_CODE_EXECUTION) continue;
      if (content.length > 0) {
        inputItems.push({
          ...message,
          content,
        });
        content = [];
      }
      inputItems.push(block.originalCall);
    } else if (block.type !== PROVIDER_TOOL_CALL_RESULT_TYPE) {
      content.push(block);
    }
  }
  if (content.length > 0) {
    inputItems.push({
      ...message,
      content,
    });
  }
  return inputItems.length > 0 ? inputItems : [message];
}

function convertMessageToResponsesItems({
  message,
  reasoningSupported,
}: {
  message: Message;
  reasoningSupported: boolean | undefined;
}) {
  if (message.role === "tool") {
    const { content } = message;
    return [
      {
        type: "function_call_output",
        call_id: message.tool_call_id,
        output:
          Array.isArray(content) && content.length
            ? content.map((contentPart) =>
                responsesContentTypesByRole.tool.includes(contentPart?.type)
                  ? filterResponsesContentParts({
                      content: [contentPart],
                      role: "tool",
                    })[0]
                  : {
                      type: "input_text",
                      text: JSON.stringify(contentPart),
                    },
              )
            : typeof content == "string"
              ? content
              : JSON.stringify(content),
      },
    ];
  }
  if (message.role !== "assistant") return [message];
  const { tool_calls, reasoning_summary, otherOutputs, outputOrder, ...rest } = message;
  const reasoningItems =
    reasoningSupported && Array.isArray(reasoning_summary) ? reasoning_summary : [];
  const functionCallItems = Array.isArray(tool_calls)
    ? tool_calls.map((tool_call: any) => ({
        id: tool_call.output_item_id,
        arguments: tool_call.function.arguments,
        call_id: tool_call.call_id || tool_call.id,
        name: tool_call.function.name,
        type: "function_call",
      }))
    : [];
  const contentMessages =
    rest.content && (!Array.isArray(rest.content) || rest.content.length > 0)
      ? splitProviderToolBlocks(rest)
      : [];
  return sortByOutputOrder({
    items: [
      ...reasoningItems,
      ...(Array.isArray(otherOutputs) ? otherOutputs : []),
      ...contentMessages,
      ...functionCallItems,
    ].map((message) => ({
      ...message,
      id: getResponsesOutputItemId(message),
    })),
    outputOrder,
  });
}

function pickAllowedResponsesItems(items: any[] = []) {
  return items
    .map((item) => {
      const responsesItemAllowedField =
        responsesItemAllowedFields[item.type] ||
        (item.role && (!item.type || item.type === "message") ? responsesMessageAllowedFields : []);
      const message = Lodash.default.pickBy(
        Lodash.default.pick(item, responsesItemAllowedField),
        (fieldValue: any) => fieldValue != null,
      );
      if ("content" in message) {
        message.content = filterResponsesContentParts({
          content: message.content,
          role: message.role,
        });
      }
      return message;
    })
    .filter((message) => Object.keys(message).length > 0);
}

export const buildResponsesInput = async ({
  messages,
  cacheController,
  blobStorageController,
  reasoningSupported,
  pdfSupported,
  pdfDetail,
  externalImageURLSupported = true,
}: {
  messages: Message[];
  cacheController?: (value: any) => any;
  blobStorageController?: BlobStorageController;
  reasoningSupported: boolean | undefined;
  pdfSupported: boolean | undefined;
  pdfDetail: string | undefined;
  externalImageURLSupported?: boolean;
}) => {
  const { totalSizeInMB } = summarizeAttachmentSizes(messages);
  const canSendPDFs = pdfSupported && totalSizeInMB <= 50;
  return pickAllowedResponsesItems(
    (
      await Promise.all(
        messages.map(async (message: Message) => {
          if (["user", "tool"].includes(message.role) && Array.isArray(message.content)) {
            const convertedParts = (
              await Promise.all(
                message.content.map(async (attachment: ContentPart) => {
                  const usableAttachment = omitAnimatedGifImage(attachment);
                  if (usableAttachment) return usableAttachment;
                  if (attachment.type === "tm_image_file") {
                    let url;
                    if (attachment.metadata?.localBlobID) {
                      if (!blobStorageController)
                        throw Error("Blob file found but blobStorageController is not provided");
                      url = await blobStorageController.getBlobBase64(
                        attachment.metadata.localBlobID,
                        {
                          metadata: attachment.metadata,
                        },
                      );
                      if (!url)
                        throw Error(
                          `Unable to access the attachment "${attachment.metadata.name || ""}". Please try again or check your attachments.`,
                        );
                    } else if (!externalImageURLSupported && attachment.sync?.url) {
                      const { base64 } = await parseAttachmentWithCache(attachment, {
                        cacheController,
                        blobStorageController,
                      });
                      url = base64;
                    } else url = attachment.sync?.url || attachment.metadata!.base64;
                    return {
                      type: "image_url",
                      image_url: {
                        url,
                        detail: "high",
                      },
                    };
                  }
                  if (["tm_text_file", "tm_blob_file"].includes(attachment.type)) {
                    const rawPDF =
                      canSendPDFs &&
                      attachment.metadata?.fileFormat === "pdf" &&
                      attachment.metadata?.size! < 50 * 1024 * 1024;
                    if (rawPDF && attachment.sync?.url)
                      return {
                        type: "file",
                        file: {
                          file_url: attachment.sync.url,
                          detail: pdfDetail,
                        },
                      };
                    const { text, base64 } = await parseAttachmentWithCache(attachment, {
                      rawPDF,
                      cacheController,
                      blobStorageController,
                    });
                    if (rawPDF) {
                      return {
                        type: "file",
                        file: {
                          filename: attachment.metadata?.name || "file.pdf",
                          file_data: base64,
                          detail: pdfDetail,
                        },
                      };
                    }
                    if (text) {
                      return {
                        type: "text",
                        text,
                      };
                    }
                    return {
                      type: "text",
                      text: formatAttachmentDescription(attachment as Attachment),
                    };
                  }
                  return attachment;
                }),
              )
            )
              .filter(Boolean)
              .filter((item) => typeof item.text != "string" || item.text.trim() !== "");
            return {
              ...message,
              content: joinTextParts(convertedParts),
            };
          }
          return message;
        }),
      )
    )
      .map((item) =>
        Array.isArray(item.content)
          ? {
              ...item,
              content: item.content.map((contentPart) => {
                if (contentPart.type === "text") {
                  const { textAnnotations, ...rest } = contentPart;
                  return {
                    ...rest,
                    type: item.role === "assistant" ? "output_text" : "input_text",
                  };
                }
                if (contentPart.type === "file")
                  return {
                    ...contentPart.file,
                    type: "input_file",
                  };
                if (contentPart.type === "refusal") {
                  const { text: refusal, ...rest } = contentPart;
                  return {
                    ...rest,
                    refusal,
                  };
                }
                return contentPart.type === "image_url"
                  ? {
                      type: "input_image",
                      image_url: contentPart.image_url?.url,
                      detail: contentPart.image_url?.detail || "auto",
                    }
                  : contentPart;
              }),
            }
          : item,
      )
      .map((item) =>
        Array.isArray(item.content) && item.role === "assistant"
          ? {
              ...item,
              content: item.content.filter(
                (contentPart: ContentPart) =>
                  !SYNCABLE_BLOCK_TYPES.includes(contentPart.type) ||
                  contentPart.type === PROVIDER_TOOL_CALL_TYPE,
              ),
            }
          : item,
      )
      .flatMap((item) =>
        convertMessageToResponsesItems({
          message: item,
          reasoningSupported,
        }),
      )
      .map((item, index, list) =>
        item.type === "code_interpreter_call" ||
        (item.type === "reasoning" && list[index + 1]?.type === "code_interpreter_call")
          ? item
          : Lodash.default.omit(item, "id"),
      )
      .filter((item, index, list) => {
        if (item.type !== "reasoning" || list[index + 1]?.role !== "user") return true;
        metrics.count("invalid_reasoning_message", 1);
        return false;
      }),
  );
};
