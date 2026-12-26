import type { Message } from "../../../shared/types";
import { textToBase64 } from "../../attachments/AttachmentContentBuilders.ts";
import { v4 as uuidv4 } from "uuid";
import { ApplicationConstants } from "../../../shared/constants/ApplicationConstants.ts";
export function addExecutedToolCitations({
  message,
  citations,
}: {
  message: Message;
  citations: any;
}) {
  if (!message?.executed_tools)
    return {
      message,
      citations,
    };
  const finishedMessage: any = {
    ...message,
  };
  const searchCitations = finishedMessage.executed_tools
    .flatMap((executed_tool: any) => executed_tool?.search_results?.results || [])
    .filter((item: any) => item?.url)
    .map((item: any) => ({
      title: item.title || item.url,
      url: item.url,
    }));
  delete finishedMessage.executed_tools;
  return {
    message: finishedMessage,
    citations: Array.isArray(citations) && citations.length ? citations : searchCitations,
  };
}

/** Reasoning under one name, and no empty tool calls or annotations. */
export function normalizeAnswerFields(message: Message) {
  if (message && typeof message.reasoning == "string" && !message.reasoning_content) {
    message.reasoning_content = message.reasoning;
    delete message.reasoning;
  }
  if (message?.tool_calls && message.tool_calls.length === 0 && message.content) {
    delete message.tool_calls;
  }
  if (message?.annotations) {
    delete message.annotations;
  }
}

/** Counts cached tokens apart from the rest of the prompt. */
export function separateCachedTokens(usage: any) {
  const cached_tokens = usage?.prompt_tokens_details?.cached_tokens;
  if (cached_tokens) {
    usage.cache_read_input_tokens = cached_tokens;
    usage.prompt_tokens = usage.prompt_tokens - cached_tokens;
  }
}

/** Providers report sources as links, objects or `url_citation` parts; the chat shows a title and a link. */
export function normalizeCitations(citations: any) {
  if (typeof citations?.[0] == "object") {
    citations = citations
      .map((citation: any) =>
        citation.url_citation?.url
          ? {
              title: citation.url_citation.title,
              url: citation.url_citation.url,
            }
          : citation.url
            ? {
                title: citation.title || citation.url,
                url: citation.url,
              }
            : null,
      )
      .filter(Boolean);
  }
  if (typeof citations?.[0] == "string") {
    citations = citations.map((citation: any) => ({
      title: citation,
      url: citation,
    }));
  }
  return citations;
}

/** Long reasoning details are kept as a separate file, so the chat itself stays small. */
export function moveLongReasoningDetailsToBlob(message: Message) {
  const metaBlobs: any[] = [];
  const json = JSON.stringify(message?.reasoning_details);
  if (message?.reasoning_details && json.length > ApplicationConstants) {
    const metaBlobID = uuidv4();
    metaBlobs.push({
      id: metaBlobID,
      type: "tm_blob_file",
      text: "[Openrouter reasoning details]",
      metadata: {
        name: `reasoning_details_${message?.id || uuidv4()}.txt`,
        base64: textToBase64(json),
        fileFormat: "text",
        size: json.length,
      },
    });
    (message as any).reasoning_details = {
      metaBlobID,
    };
  }
  return metaBlobs;
}
