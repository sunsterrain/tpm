import type { Message } from "../../../shared/types";
import { parseGeminiCandidates } from "./parseGeminiCandidates.ts";
import { addGroundingCitations } from "./addGroundingCitations.ts";
import { getMessageText } from "../../chat/conversation/messageText.ts";
import { mergeAdjacentTextParts } from "../../chat/generation/ContextWindowTruncation.ts";
import { buildGroundingToolCalls } from "./buildGroundingToolCalls.ts";

/** Adds one streamed piece to the answer so far. Returns the new message, the old one stays as it was. */
export function addGeminiChunk({ parsed, message }: { parsed: any; message: Message }) {
  const {
    content,
    tool_calls,
    usage,
    reasoning_content,
    finish,
    metaBlobs,
    groundingMetadata,
    otherGeminiOutputs,
    geminiOutputOrder,
  } = parseGeminiCandidates(parsed);
  const activeGroundingMetadata = groundingMetadata || message?.groundingMetadata;
  const citedParts = addGroundingCitations({
    groundingMetadata,
    textContent: getMessageText(content),
  });
  const responseParts = mergeAdjacentTextParts(
    ((message?.content || []) as any[]).concat(content || []),
    "",
  ).map((adjacentTextPart: any) =>
    adjacentTextPart.type === "text" && citedParts?.length
      ? {
          ...adjacentTextPart,
          textAnnotations: citedParts,
        }
      : adjacentTextPart,
  );
  const groundingToolCalls = buildGroundingToolCalls(activeGroundingMetadata);
  message = {
    ...message,
    finish,
    usage,
    role: "assistant",
    content: responseParts,
    reasoning_content: (message?.reasoning_content || "") + (reasoning_content || ""),
    ...(tool_calls
      ? {
          tool_calls: (message?.tool_calls || []).concat(tool_calls),
        }
      : {}),
    ...(otherGeminiOutputs?.length
      ? {
          otherGeminiOutputs: (message?.otherGeminiOutputs || []).concat(otherGeminiOutputs),
        }
      : {}),
    ...(geminiOutputOrder?.length
      ? {
          geminiOutputOrder: (message?.geminiOutputOrder || []).concat(
            geminiOutputOrder.map((item) => ({
              ...item,
              index: (message?.geminiOutputOrder?.length || 0) + item.index,
            })),
          ),
        }
      : {}),
    ...(metaBlobs?.length
      ? {
          metaBlobs: (message?.metaBlobs || []).concat(metaBlobs),
        }
      : {}),
    ...(activeGroundingMetadata
      ? {
          groundingMetadata: activeGroundingMetadata,
        }
      : {}),
    ...(groundingToolCalls
      ? {
          webSearch: groundingToolCalls,
        }
      : {}),
  };
  if (reasoning_content && !message._reasoning_start) {
    message._reasoning_start = Date.now();
  }
  if (!(!message._reasoning_start || reasoning_content || message._reasoning_finish)) {
    message._reasoning_finish = Date.now();
  }
  return message;
}
