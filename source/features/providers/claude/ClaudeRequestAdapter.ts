import { md5Hash } from "../../../shared/utils/encryption.ts";
import { captureException } from "@sentry/browser";
import {
  formatSearchLabel,
  formatReadPageLabel,
} from "../../chat/conversation/WebSearchActionLabels.ts";
import { convertAnthropicCodeExecutionContent } from "./ClaudeMessageConversion.ts";
import type { ContentPart } from "../../../shared/types";

export const claudeNetworkErrorMessage =
  "Something went wrong. This could be a temporary network connection issue. Please try again or contact support. Opening the console might help clarifying the issue.";

export const claudeParameterDefinitions = [
  {
    name: "temperature",
    keyName: "temperature",
    type: "number",
    min: 0,
    max: 1,
  },
  {
    name: "topP",
    keyName: "top_p",
    type: "number",
  },
  {
    name: "topK",
    keyName: "top_k",
    type: "number",
  },
  {
    name: "maxTokens",
    keyName: "max_tokens",
    type: "number",
  },
  {
    name: "reasoningEffort",
    transformer: "claudeThinkingBudget",
  },
];

function extractClaudeProviderToolCalls({
  content,
}: {
  content: string | ContentPart[] | null | undefined;
}) {
  if (!Array.isArray(content)) return null;
  const toolCalls = content
    .filter(
      (item) =>
        item?.type === "server_tool_use" &&
        (item?.name === "web_search" || item?.name === "web_fetch"),
    )
    .map((item, index) => {
      let formatSearchLabelResult;
      const id = typeof item?.id == "string" ? item.id : undefined;
      const name = item?.name;
      if (name === "web_search") {
        const query = typeof item?.input?.query == "string" ? item.input.query : undefined;
        formatSearchLabelResult = query ? formatSearchLabel(query) : undefined;
      } else if (name === "web_fetch") {
        const url = typeof item?.input?.url == "string" ? item.input.url : undefined;
        formatSearchLabelResult = url ? formatReadPageLabel(url) : undefined;
      }
      return {
        id: `aws_call_${md5Hash(id || `${index}:${formatSearchLabelResult || ""}`)}`,
        provider: "anthropic",
        toolName: name,
        ...(formatSearchLabelResult
          ? {
              description: formatSearchLabelResult,
            }
          : {}),
      };
    });
  return toolCalls.length > 0
    ? {
        version: 1,
        calls: toolCalls,
      }
    : null;
}

export const buildAnthropicWebSearchCalls = (
  content: string | ContentPart[] | null | undefined,
) => {
  try {
    return extractClaudeProviderToolCalls({
      content,
    });
  } catch (error) {
    console.error("Failed to build webSearch (anthropic)", error);
    captureException(error);
    return null;
  }
};

export const transformAnthropicCodeExecution = (
  content: string | ContentPart[] | null | undefined,
) => {
  try {
    return convertAnthropicCodeExecutionContent({
      content,
    });
  } catch (error) {
    console.error("Failed to transform codeExecution (anthropic)", error);
    captureException(error);
    return content;
  }
};

export const mergeTextContentsWithCitations = (
  textContents: string | ContentPart[] | null | undefined,
) => {
  try {
    if (!Array.isArray(textContents)) return textContents;
    const items = [];
    let block: any = null;
    const flushTextBlock = () => {
      if (block && block.text) {
        items.push(block);
      }
      block = null;
    };
    for (const textContent of textContents) {
      if (textContent.type !== "text") {
        flushTextBlock();
        items.push(textContent);
        continue;
      }
      if (!block) {
        block = {
          type: "text",
          text: "",
        };
      }
      block.text += textContent.text || "";
      if (!Array.isArray(textContent.citations) || !textContent.citations?.length) continue;
      block.textAnnotations = block.textAnnotations || [];
      const searchSource = {
        type: "tm_web_search_source",
        apiType: "anthropic",
        startIndex: block.text.length - (textContent.text ? textContent.text.length : 0),
        endIndex: block.text.length,
        sources: [] as any[],
        originalAnnotation: textContent.citations,
      };
      for (const citation of textContent.citations)
        searchSource.sources.push({
          title: citation.title,
          url: citation.url,
          snippet: citation.cited_text,
        });
      block.textAnnotations.push(searchSource);
    }
    flushTextBlock();
    return items;
  } catch (error) {
    console.error("Failed to merge text contents with citations", error);
    captureException(error);
    return textContents;
  }
};
