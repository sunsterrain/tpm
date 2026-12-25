import {
  PROVIDER_TOOL_CALL_TYPE,
  PROVIDER_TOOL_IDS,
  PROVIDER_TOOL_CALL_RESULT_TYPE,
} from "../ProviderToolConstants.js";
import { v4 as uuidv4 } from "uuid";
import {
  getExtensionFromMimeType,
  textToBase64,
} from "../../attachments/AttachmentContentBuilders.js";
import { ApplicationConstants } from "../../../shared/constants/ApplicationConstants.js";

function convertGeminiPartToToolBlock({ part, id: callID }) {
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
    const matches = part.codeExecutionResult.outcome === "OUTCOME_OK";
    return {
      type: PROVIDER_TOOL_CALL_RESULT_TYPE,
      callID,
      name: PROVIDER_TOOL_IDS.GEMINI_CODE_EXECUTION,
      output: {
        stdout: (matches && part.codeExecutionResult.output) || "",
        stderr: matches ? "" : part.codeExecutionResult.output || "",
      },
      originalResult: part,
    };
  }
  return null;
}

export const parseGeminiCandidates = (parsed) => {
  let finishReason;
  const metaBlobs = [];
  const parts = parsed.candidates?.[0]?.content?.parts || [];
  const toolCalls = [];
  const otherGeminiOutputs = [];
  const geminiOutputOrder = [];
  const content = [];
  parts
    .filter((part) => !part.thought)
    .forEach((part, index) => {
      const id =
        part.functionCall?.id ||
        part.toolCall?.id ||
        part.toolResponse?.id ||
        (part.executableCode || part.codeExecutionResult
          ? parsed.responseId
          : uuidv4());
      geminiOutputOrder.push({
        index,
        id,
        type: part.functionCall
          ? "functionCall"
          : part.text
            ? "text"
            : part.inlineData
              ? "inlineData"
              : part.toolCall
                ? "toolCall"
                : part.toolResponse
                  ? "toolResponse"
                  : part.executableCode
                    ? "executableCode"
                    : part.codeExecutionResult
                      ? "codeExecutionResult"
                      : Object.keys(part).find(
                          (partKey) => partKey !== "thoughtSignature",
                        ) || "unknown",
      });
      if (part.functionCall) {
        const options = {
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
        toolCalls.push(options);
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
        const text =
          `file-${Date.now()}` +
          (part.inlineData?.mimeType
            ? `.${getExtensionFromMimeType(part.inlineData?.mimeType)}`
            : "");
        if (part.inlineData.mimeType.startsWith("image/")) {
          content.push({
            id,
            type: "tm_image_file",
            metadata: {
              name: text,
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
              name: text,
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
    if (
      toolCall.thoughtSignature &&
      toolCall.thoughtSignature.length > ApplicationConstants
    ) {
      const uuidv4Result = uuidv4();
      metaBlobs.push({
        id: uuidv4Result,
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
        metaBlobID: uuidv4Result,
      };
    }
  });
  content.forEach((item) => {
    if (
      item.metadata?.thoughtSignature &&
      item.metadata?.thoughtSignature.length > ApplicationConstants
    ) {
      const uuidv4Result = uuidv4();
      metaBlobs.push({
        id: uuidv4Result,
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
        metaBlobID: uuidv4Result,
      };
    }
  });
  const joined = parts
    .filter((part) => part.thought && part.text)
    .map((part) => part.text)
    .join("\n\n");
  const groundingMetadata = parsed.candidates?.[0]?.groundingMetadata;
  const promptTokenCount = parsed.usageMetadata?.promptTokenCount || 0;
  const _ = parsed.usageMetadata?.candidatesTokenCount || 0;
  const cachedContentTokenCount =
    parsed.usageMetadata?.cachedContentTokenCount || 0;
  const tokenCount =
    parsed.usageMetadata?.candidatesTokensDetails?.find(
      (candidatesTokensDetail) => candidatesTokensDetail.modality === "IMAGE",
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
          completion_tokens: _ - tokenCount,
          prompt_tokens: promptTokenCount - cachedContentTokenCount,
          total_tokens: parsed.usageMetadata?.totalTokenCount,
          cache_read_input_tokens: cachedContentTokenCount,
          thinking_tokens: parsed.usageMetadata?.thoughtsTokenCount || 0,
          image_completion_tokens: tokenCount,
        }
      : undefined,
    finish:
      (finishReason = parsed.candidates?.[0]?.finishReason) === "MAX_TOKENS"
        ? "length"
        : ["SAFETY", "PROHIBITED_CONTENT"].includes(finishReason)
          ? "incomplete"
          : finishReason,
    reasoning_content: joined,
    groundingMetadata,
    metaBlobs,
  };
};
