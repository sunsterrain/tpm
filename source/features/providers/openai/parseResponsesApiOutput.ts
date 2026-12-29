import type { ContentPart } from "../../../shared/types";
import { md5Hash } from "../../../shared/utils/encryption.ts";
import * as Lodash from "lodash";
import {
  formatSearchLabel,
  formatOpenLabel,
  formatFindInPageLabel,
} from "../../chat/conversation/WebSearchActionLabels.ts";
import {
  PROVIDER_TOOL_CALL_TYPE,
  PROVIDER_TOOL_IDS,
  PROVIDER_TOOL_CALL_RESULT_TYPE,
} from "../ProviderToolConstants.ts";

function getLatestOutputItems(outputItems: any[]) {
  if (!Array.isArray(outputItems)) return [];
  let lastUserMessageIndex = -1;
  outputItems.forEach((outputItem, index) => {
    if (outputItem?.type === "message" && outputItem?.role === "user") {
      lastUserMessageIndex = index;
    }
  });
  return lastUserMessageIndex === -1 ? outputItems : outputItems.slice(lastUserMessageIndex + 1);
}

function extractGeminiProviderToolCalls({
  processedResponse,
}: {
  processedResponse: Record<string, any>;
}) {
  if (!processedResponse || typeof processedResponse != "object") return null;
  const functionCalls = (
    Array.isArray(processedResponse.otherOutputs) ? processedResponse.otherOutputs : []
  )
    .filter((otherOutput) => otherOutput?.type === "web_search_call")
    .map((otherOutput, index: number) => {
      let formatSearchLabelResult;
      const id = typeof otherOutput?.id == "string" ? otherOutput.id : undefined;
      const type = otherOutput?.action?.type;
      const query = otherOutput?.action?.query;
      const url = otherOutput?.action?.url;
      const pattern = otherOutput?.action?.pattern;
      if (type === "search" && query) {
        formatSearchLabelResult = formatSearchLabel(query);
      } else if (type === "open_page" && url) {
        formatSearchLabelResult = formatOpenLabel(url);
      } else if (type === "find_in_page" && pattern && url) {
        formatSearchLabelResult = formatFindInPageLabel({
          pattern,
          url,
        });
      }
      return {
        id: `ows_call_${md5Hash(id || `${index}:${query || url || ""}`)}`,
        provider: "openai",
        toolName: "web_search",
        ...(formatSearchLabelResult
          ? {
              description: formatSearchLabelResult,
            }
          : {}),
      };
    });
  return functionCalls.length > 0
    ? {
        version: 1,
        calls: functionCalls,
      }
    : null;
}

export const parseResponsesApiOutput: any = (buffer: Record<string, any>) => {
  if (!Array.isArray(buffer?.output)) {
    console.warn("Invalid OpenAI response format:", buffer);
    return {
      content: [],
      tool_calls: [],
    };
  }
  const latestOutputItems = getLatestOutputItems(buffer.output);
  const content = latestOutputItems.flatMap((originalCall) => {
    if (originalCall.type === "message")
      return (originalCall.content || []).map((contentPart: ContentPart) => ({
        id: originalCall.id,
        output_item_id: originalCall.id,
        type: contentPart.type === "refusal" ? "refusal" : "text",
        text: contentPart.text || contentPart.refusal || "",
        ...(Array.isArray(contentPart.annotations) && contentPart.annotations.length
          ? {
              textAnnotations: contentPart.annotations.map((annotation) =>
                annotation.type === "url_citation"
                  ? {
                      apiType: "openai",
                      startIndex: annotation.start_index,
                      endIndex: annotation.end_index,
                      sources: [
                        {
                          url: annotation.url,
                          title: annotation.title,
                        },
                      ],
                      type: "tm_web_search_source",
                      originalAnnotation: annotation,
                    }
                  : annotation.type === "container_file_citation"
                    ? {
                        apiType: "openai",
                        startIndex: annotation.start_index,
                        endIndex: annotation.end_index,
                        fileID: annotation.file_id,
                        fileName: annotation.filename,
                        type: "tm_file_attachment",
                        originalAnnotation: annotation,
                      }
                    : {
                        type: "tm_unsupported_annotation",
                        apiType: "openai",
                        originalAnnotation: annotation,
                      },
              ),
            }
          : {}),
      }));
    if (originalCall.type === "code_interpreter_call") {
      if (!originalCall || originalCall.type !== "code_interpreter_call") return [];
      const toolCallBlocks = [];
      toolCallBlocks.push({
        type: PROVIDER_TOOL_CALL_TYPE,
        id: originalCall.id,
        name: PROVIDER_TOOL_IDS.OPENAI_CODE_EXECUTION,
        input: {
          code: originalCall.code || "",
        },
        originalCall,
      });
      if (originalCall.status && originalCall.status !== "in_progress") {
        const hasCompleted = originalCall.status === "completed";
        toolCallBlocks.push({
          type: PROVIDER_TOOL_CALL_RESULT_TYPE,
          callID: originalCall.id,
          name: PROVIDER_TOOL_IDS.OPENAI_CODE_EXECUTION,
          output: {
            stdout: "",
            stderr: hasCompleted ? "" : "Code execution failed",
          },
          originalResult: originalCall,
        });
      }
      return toolCallBlocks;
    }
    return [];
  });
  const matchingLatestOutputItems = latestOutputItems.filter(
    (latestOutputItem) => latestOutputItem.type === "reasoning",
  );
  const reasoningText = matchingLatestOutputItems
    .flatMap((item) => (item.summary || []).map((summaryPart: any) => summaryPart.text || ""))
    .join("\n\n");
  const toolCalls = latestOutputItems
    .filter((latestOutputItem) => latestOutputItem.type === "function_call")
    .map((latestOutputItem) => ({
      id: latestOutputItem.call_id,
      output_item_id: latestOutputItem.id,
      call_id: latestOutputItem.call_id,
      type: "function",
      function: {
        name: latestOutputItem.name,
        arguments: latestOutputItem.arguments,
      },
    }));
  const cached_tokens = buffer.usage?.input_tokens_details?.cached_tokens;
  const promptTokens = cached_tokens
    ? buffer.usage?.input_tokens - cached_tokens
    : buffer.usage?.input_tokens;
  const usage = {
    completion_tokens: buffer.usage?.output_tokens,
    prompt_tokens: promptTokens,
    total_tokens: buffer.usage?.total_tokens,
    ...(cached_tokens
      ? {
          cache_read_input_tokens: cached_tokens,
        }
      : {}),
  };
  const reason = buffer.incomplete_details?.reason;
  const finish = reason === "max_output_tokens" ? "length" : reason;
  const processedResponse = {
    content,
    tool_calls: toolCalls,
    otherOutputs: latestOutputItems.filter(
      (latestOutputItem) =>
        latestOutputItem.type !== "message" &&
        latestOutputItem.type !== "function_call" &&
        latestOutputItem.type !== "reasoning" &&
        latestOutputItem.type !== "code_interpreter_call",
    ),
    outputOrder: latestOutputItems.map((latestOutputItem, index) =>
      Lodash.default.pickBy(
        {
          index,
          type: latestOutputItem?.type,
          id: latestOutputItem?.id,
          call_id: latestOutputItem?.call_id,
        },
        (fieldValue: any) => fieldValue !== undefined,
      ),
    ),
    usage,
    finish,
    reasoning_summary: matchingLatestOutputItems,
    reasoning_content: reasoningText,
    _reasoning_start: buffer._reasoning_start,
    _reasoning_finish: buffer._reasoning_finish,
  };
  let webSearch = null;
  try {
    webSearch = extractGeminiProviderToolCalls({
      processedResponse,
    });
  } catch (error) {
    console.error("Failed to build webSearch", error);
  }
  return {
    ...processedResponse,
    ...(webSearch
      ? {
          webSearch,
        }
      : {}),
  };
};
