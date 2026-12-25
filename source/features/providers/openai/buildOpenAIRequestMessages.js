import {
  chatContentTypesByRole,
  chatContentPartFields,
  allowedMessageKeysByRole,
} from "./OpenAIChatCompletionsAdapter.js";
import * as Lodash from "lodash";
import { buildChatCompletionsMessages } from "./buildChatCompletionsMessages.js";
import { restoreReasoningDetails } from "./restoreReasoningDetails.js";
function pickContentPartFields({ contentPart, fieldsByType }) {
  const fieldsByTypeEntry = fieldsByType[contentPart?.type];
  if (!fieldsByTypeEntry) return null;
  const pickedContentPart = Lodash.default.pickBy(
    Lodash.default.pick(contentPart, fieldsByTypeEntry),
    (fieldValue) => fieldValue != null,
  );
  if (contentPart.type === "image_url") {
    pickedContentPart.image_url = Lodash.default.pickBy(
      Lodash.default.pick(contentPart.image_url, ["url", "detail"]),
      (fieldValue) => fieldValue != null,
    );
  }
  if (contentPart.type === "file") {
    pickedContentPart.file = Lodash.default.pickBy(
      Lodash.default.pick(contentPart.file, ["file_data", "file_id", "filename"]),
      (fieldValue) => fieldValue != null,
    );
  }
  return pickedContentPart;
}

function pickSupportedContentParts({ content, role, extraSupportedContentTypesByRole }) {
  if (!Array.isArray(content)) return content;
  const allowedContentTypes = [
    ...(chatContentTypesByRole[role] || []),
    ...(extraSupportedContentTypesByRole[role] || []),
  ];
  return content
    .filter((part) => allowedContentTypes.includes(part?.type))
    .map((contentPart) =>
      pickContentPartFields({
        contentPart,
        fieldsByType: chatContentPartFields,
      }),
    )
    .filter(Boolean);
}

function pickSupportedMessageFields(
  sourceMessages = [],
  { extraSupportedMessageProperties = [], extraSupportedContentTypesByRole = {} } = {},
) {
  return sourceMessages.map((sourceMessage) => {
    let toolCalls;
    const allowedMessageKeys = [
      ...(allowedMessageKeysByRole[sourceMessage.role] || []),
      ...extraSupportedMessageProperties,
    ];
    const message = Lodash.default.pickBy(
      Lodash.default.pick(sourceMessage, allowedMessageKeys),
      (fieldValue) => fieldValue != null,
    );
    if ("content" in message) {
      message.content = pickSupportedContentParts({
        content: message.content,
        role: message.role,
        extraSupportedContentTypesByRole,
      });
    }
    if (message.tool_calls) {
      toolCalls = message.tool_calls;
      message.tool_calls = Array.isArray(toolCalls)
        ? toolCalls.map((toolCall) =>
            Lodash.default.pickBy(
              {
                id: toolCall.id,
                type: toolCall.type,
                function: toolCall.function
                  ? Lodash.default.pickBy(
                      Lodash.default.pick(toolCall.function, ["name", "arguments"]),
                      (fieldValue) => fieldValue != null,
                    )
                  : undefined,
              },
              (fieldValue) => fieldValue != null,
            ),
          )
        : toolCalls;
    }
    if (message.function_call) {
      message.function_call = Lodash.default.pickBy(
        Lodash.default.pick(message.function_call, ["name", "arguments"]),
        (fieldValue) => fieldValue != null,
      );
    }
    return message;
  });
}

/** The history in the form this endpoint accepts. A few providers take extra fields, such as earlier reasoning. */
export async function buildOpenAIRequestMessages({
  endpoint,
  contextMessages,
  modelInfo,
  cacheController,
  blobStorageController,
}) {
  const isOpenRouter = endpoint === "https://openrouter.ai/api/v1/chat/completions";
  const extraSupportedMessageProperties = [
    ...(isOpenRouter ? ["reasoning_details"] : []),
    ...(endpoint === "https://api.moonshot.ai/v1/chat/completions" ||
    endpoint === "https://api.deepseek.com/chat/completions" ||
    endpoint === "https://api.deepseek.com/v1/chat/completions"
      ? ["reasoning_content"]
      : []),
  ];
  const extraSupportedContentTypesByRole = {
    ...(isOpenRouter || endpoint === "https://ai-gateway.vercel.sh/v1/chat/completions"
      ? {
          assistant: ["image_url"],
        }
      : {}),
  };
  let requestMessages = await buildChatCompletionsMessages({
    messages: contextMessages,
    cacheController,
    blobStorageController,
    pdfSupported: modelInfo?.pdfSupported,
    externalPDFURLSupported: modelInfo?.externalPDFURLSupported,
    externalImageURLSupported: modelInfo?.externalImageURLSupported,
  });
  if (isOpenRouter) {
    requestMessages = await restoreReasoningDetails({
      messages: requestMessages,
      cacheController,
      blobStorageController,
    });
  }
  return pickSupportedMessageFields(requestMessages, {
    extraSupportedMessageProperties,
    extraSupportedContentTypesByRole,
  });
}
