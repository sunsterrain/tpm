import type { ContentPart, GeminiResponse } from "../../../shared/types";
import {
  PROVIDER_TOOL_CALL_TYPE,
  PROVIDER_TOOL_IDS,
  PROVIDER_TOOL_CALL_RESULT_TYPE,
} from "../ProviderToolConstants.ts";
import { v4 as uuidv4 } from "uuid";
import {
  getExtensionFromMimeType,
  textToBase64,
} from "../../attachments/AttachmentContentBuilders.ts";
import { ApplicationConstants } from "../../../shared/constants/ApplicationConstants.ts";

function convertGeminiPartToToolBlock({ part, id: callID }: { part: ContentPart; id: string }) {
  if (!part) return null;
  if (part.executableCode)
    return {
      type: PROVIDER_TOOL_CALL_TYPE,
      id: callID,
      name: PROVIDER_TOOL_IDS.GEMINI_CODE_EXECUTION,
      input: {
        code: part.executableCode.code || "",
      },
      originalCall: part,
      ...(part.thoughtSignature
        ? {
            thoughtSignature: part.thoughtSignature,
          }
        : {}),
    };
  if (part.codeExecutionResult) {
    const hasSucceeded = part.codeExecutionResult.outcome === "OUTCOME_OK";
    return {
      type: PROVIDER_TOOL_CALL_RESULT_TYPE,
      callID,
      name: PROVIDER_TOOL_IDS.GEMINI_CODE_EXECUTION,
      output: {
        stdout: (hasSucceeded && part.codeExecutionResult.output) || "",
        stderr: hasSucceeded ? "" : part.codeExecutionResult.output || "",
      },
      originalResult: part,
    };
  }
  return null;
}

function getGeminiPartType(part: ContentPart) {
  if (part.functionCall) return "functionCall";
  if (part.text) return "text";
  if (part.inlineData) return "inlineData";
  if (part.toolCall) return "toolCall";
  if (part.toolResponse) return "toolResponse";
  if (part.executableCode) return "executableCode";
  if (part.codeExecutionResult) return "codeExecutionResult";
  return Object.keys(part).find((partKey) => partKey !== "thoughtSignature") || "unknown";
}

export const parseGeminiCandidates = (parsed: GeminiResponse) => {
  const finishReason = parsed.candidates?.[0]?.finishReason;
  const metaBlobs: any[] = [];
  const parts = parsed.candidates?.[0]?.content?.parts || [];
  const toolCalls: any[] = [];
  const otherGeminiOutputs: any[] = [];
  const geminiOutputOrder: any[] = [];
  const content: any[] = [];
  parts
    .filter((part: ContentPart) => !part.thought)
    .forEach((part: ContentPart, index: number) => {
      const id =
        part.functionCall?.id ||
        part.toolCall?.id ||
        part.toolResponse?.id ||
        (part.executableCode || part.codeExecutionResult ? parsed.responseId : uuidv4());
      geminiOutputOrder.push({
        index,
        id,
        type: getGeminiPartType(part),
      });
      if (part.functionCall) {
        const toolCall = {
          id,
          type: "function",
          function: {
            name: part.functionCall.name,
            arguments: JSON.stringify(part.functionCall.args),
          },
          ...(part.thoughtSignature
            ? {
                thoughtSignature: part.thoughtSignature,
              }
            : {}),
        };
        toolCalls.push(toolCall);
        return;
      }
      if (typeof part.text == "string") {
        content.push({
          id,
          type: "text",
          text: part.text,
          ...(part.thoughtSignature
            ? {
                thoughtSignature: part.thoughtSignature,
              }
            : {}),
        });
        return;
      }
      if (part.inlineData) {
        const fallbackFileName =
          `file-${Date.now()}` +
          (part.inlineData?.mimeType
            ? `.${getExtensionFromMimeType(part.inlineData?.mimeType)}`
            : "");
        if (part.inlineData.mimeType.startsWith("image/")) {
          content.push({
            id,
            type: "tm_image_file",
            metadata: {
              name: fallbackFileName,
              type: part.inlineData.mimeType,
              base64: `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`,
              ...(part.thoughtSignature
                ? {
                    thoughtSignature: part.thoughtSignature,
                  }
                : {}),
            },
          });
        } else {
          content.push({
            id,
            type: "tm_blob_file",
            metadata: {
              name: fallbackFileName,
              base64: `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`,
              ...(part.thoughtSignature
                ? {
                    thoughtSignature: part.thoughtSignature,
                  }
                : {}),
            },
          });
        }
        return;
      }
      if (part.executableCode || part.codeExecutionResult) {
        content.push(
          convertGeminiPartToToolBlock({
            part,
            id,
          }),
        );
      } else {
        otherGeminiOutputs.push({
          id,
          ...part,
        });
      }
    });
  toolCalls.concat(otherGeminiOutputs).forEach((toolCall) => {
    if (toolCall.thoughtSignature && toolCall.thoughtSignature.length > ApplicationConstants) {
      const metaBlobID = uuidv4();
      metaBlobs.push({
        id: metaBlobID,
        type: "tm_blob_file",
        internalBlob: true,
        text: "[Gemini thought signature]",
        metadata: {
          name: `thought-signature-${toolCall.id}.txt`,
          base64: textToBase64(toolCall.thoughtSignature),
          fileFormat: "text",
          size: toolCall.thoughtSignature.length,
        },
      });
      toolCall.thoughtSignature = {
        metaBlobID,
      };
    }
  });
  content.forEach((item) => {
    if (
      item.metadata?.thoughtSignature &&
      item.metadata?.thoughtSignature.length > ApplicationConstants
    ) {
      const toolCallID = uuidv4();
      metaBlobs.push({
        id: toolCallID,
        type: "tm_blob_file",
        text: "[Gemini thought signature]",
        internalBlob: true,
        metadata: {
          name: `thought-signature-${item.id}.txt`,
          base64: textToBase64(item.metadata.thoughtSignature),
          fileFormat: "text",
          size: item.metadata?.thoughtSignature.length,
        },
      });
      item.metadata.thoughtSignature = {
        metaBlobID: toolCallID,
      };
    }
  });
  const thoughtText = parts
    .filter((part: ContentPart) => part.thought && part.text)
    .map((part: ContentPart) => part.text)
    .join("\n\n");
  const groundingMetadata = parsed.candidates?.[0]?.groundingMetadata;
  const promptTokenCount = parsed.usageMetadata?.promptTokenCount || 0;
  const candidatesTokenCount = parsed.usageMetadata?.candidatesTokenCount || 0;
  const cachedContentTokenCount = parsed.usageMetadata?.cachedContentTokenCount || 0;
  const tokenCount =
    parsed.usageMetadata?.candidatesTokensDetails?.find(
      (candidatesTokensDetail: any) => candidatesTokensDetail.modality === "IMAGE",
    )?.tokenCount || 0;
  return {
    content,
    ...(toolCalls.length > 0
      ? {
          tool_calls: toolCalls,
        }
      : {}),
    ...(otherGeminiOutputs.length > 0
      ? {
          otherGeminiOutputs,
        }
      : {}),
    ...(geminiOutputOrder.length > 0
      ? {
          geminiOutputOrder,
        }
      : {}),
    usage: parsed.usageMetadata
      ? {
          completion_tokens: candidatesTokenCount - tokenCount,
          prompt_tokens: promptTokenCount - cachedContentTokenCount,
          total_tokens: parsed.usageMetadata?.totalTokenCount,
          cache_read_input_tokens: cachedContentTokenCount,
          thinking_tokens: parsed.usageMetadata?.thoughtsTokenCount || 0,
          image_completion_tokens: tokenCount,
        }
      : undefined,
    finish:
      finishReason === "MAX_TOKENS"
        ? "length"
        : ["SAFETY", "PROHIBITED_CONTENT"].includes(finishReason!)
          ? "incomplete"
          : finishReason,
    reasoning_content: thoughtText,
    groundingMetadata,
    metaBlobs,
  };
};
