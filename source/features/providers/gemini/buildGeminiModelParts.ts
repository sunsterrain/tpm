import type { CacheController } from "../../chat/generation/generatorTypes.ts";
import type { BlobStorageController } from "../../chat/generation/generatorTypes.ts";
import type { ContentPart, Message, ToolCall } from "../../../shared/types";
import { buildGeminiMessageParts, resolveMetaBlobText } from "./geminiMessageParts.ts";
import {
  PROVIDER_TOOL_CALL_TYPE,
  PROVIDER_TOOL_CALL_RESULT_TYPE,
  PROVIDER_TOOL_IDS,
} from "../ProviderToolConstants.ts";
import { parseAttachmentWithCache } from "../../attachments/AttachmentTextExtraction.ts";
import { Base64DataUrlParser } from "../../attachments/Base64DataUrlParser.ts";

function getCodeExecutionPart(block: ContentPart) {
  if (block.name !== PROVIDER_TOOL_IDS.GEMINI_CODE_EXECUTION) return null;
  return block.type === PROVIDER_TOOL_CALL_TYPE ? block.originalCall : block.originalResult;
}

/** Puts the parts back in the order in which Gemini sent them. */
function sortByGeminiOutputOrder(items: any[], geminiOutputOrder: any[]) {
  if (!Array.isArray(geminiOutputOrder) || !geminiOutputOrder.length) return items;
  const positions = new Map<any, any>();
  geminiOutputOrder.forEach((output, index) => {
    const typedID = output?.id && output?.type ? `${output.type}:${output.id}` : null;
    if (typedID && !positions.has(typedID)) positions.set(typedID, index);
    if (output?.id && !positions.has(output.id)) positions.set(output.id, index);
  });
  const getPosition = (item: any) =>
    positions.get(`${item.type}:${item.id}`) ?? positions.get(item.id) ?? Infinity;
  return [...items].sort((left, right) => getPosition(left) - getPosition(right));
}

function getOutputType(part: { [name: string]: any }) {
  if (part.toolCall) return "toolCall";
  if (part.toolResponse) return "toolResponse";
  return Object.keys(part).find((partKey) => partKey !== "thoughtSignature") || "unknown";
}

/** Turns one saved answer into the parts Gemini expects, thought signatures included. */
export async function buildGeminiModelParts({
  message,
  cacheController,
  blobStorageController,
}: {
  message: Message;
  cacheController?: CacheController;
  blobStorageController?: BlobStorageController;
}) {
  const storage = { cacheController, blobStorageController };

  const withThoughtSignature = async (
    part: { inlineData: { mimeType: any; data: any } } | { text: any } | { [name: string]: any },
    savedSignature: string,
  ) => {
    const thoughtSignature = await resolveMetaBlobText(savedSignature, message.metaBlobs, storage);
    return thoughtSignature ? { ...part, thoughtSignature } : part;
  };

  const hasImageFile =
    Array.isArray(message.content) &&
    message.content.some((block) => block.type === "tm_image_file");

  const buildContentPart = async (block: ContentPart) => {
    if (block.image_url?.url) {
      const { mimeType, data } = Base64DataUrlParser(block.image_url.url);
      return { type: "inlineData", part: { inlineData: { mimeType, data } } };
    }
    if (block.type === "tm_image_file") {
      const { base64 } = await parseAttachmentWithCache(block, storage);
      const { data, mimeType } = Base64DataUrlParser(base64);
      return {
        id: block.id,
        type: "inlineData",
        part: await withThoughtSignature(
          { inlineData: { mimeType, data } },
          block.metadata?.thoughtSignature,
        ),
      };
    }
    if (block.type === PROVIDER_TOOL_CALL_TYPE || block.type === PROVIDER_TOOL_CALL_RESULT_TYPE) {
      const codeExecutionPart = getCodeExecutionPart(block);
      if (!codeExecutionPart) return null;
      return {
        id: block.id || block.callID,
        type: block.type === PROVIDER_TOOL_CALL_TYPE ? "executableCode" : "codeExecutionResult",
        part: await withThoughtSignature({ ...codeExecutionPart }, block.thoughtSignature),
      };
    }
    if (!block.text || (hasImageFile && !block.thoughtSignature)) return null;
    return {
      id: block.id,
      type: "text",
      part: await withThoughtSignature({ text: block.text }, block.thoughtSignature),
    };
  };

  const buildContentParts = async () => {
    if (Array.isArray(message.content)) {
      return Promise.all(message.content.map(buildContentPart));
    }
    return message.content ? [{ part: { text: message.content } }] : [];
  };

  const buildOtherOutputPart = async ({ id, ...part }: { id: string; [name: string]: any }) => ({
    id,
    type: getOutputType(part),
    part: await withThoughtSignature(part, part.thoughtSignature),
  });

  const buildToolCallPart = async (toolCall: ToolCall) => {
    const thoughtSignature = await resolveMetaBlobText(
      toolCall.thoughtSignature,
      message.metaBlobs,
      storage,
    );
    const functionCall = {
      name: toolCall.function.name,
      args: JSON.parse(toolCall.function.arguments),
    };
    return {
      id: toolCall.id,
      type: "functionCall",
      part: thoughtSignature ? { functionCall, thoughtSignature } : { functionCall },
    };
  };

  const contentParts = await buildContentParts();
  const otherOutputParts = await Promise.all(
    (message.otherGeminiOutputs || []).map(buildOtherOutputPart),
  );
  const toolCallParts = await Promise.all((message.tool_calls || []).map(buildToolCallPart));

  const orderedParts = sortByGeminiOutputOrder(
    [...contentParts, ...otherOutputParts, ...toolCallParts].filter(Boolean),
    message.geminiOutputOrder,
  ).map((item) => item.part);

  const isCutOffByLength = message.finish === "length";
  return isCutOffByLength && orderedParts.length === 0
    ? buildGeminiMessageParts({ message, ...storage })
    : orderedParts;
}
