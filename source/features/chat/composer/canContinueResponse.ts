import type { Message } from "../../../shared/types";
import { getToolCallsFromMessage } from "../conversation/messages.ts";

/** Whether the last reply was cut off by the output limit and the model still has room for more. */
export function canContinueResponse({
  lastMessage,
  contextLength,
  isBusy,
}: {
  lastMessage: Message;
  contextLength: number;
  isBusy: boolean;
}) {
  if (isBusy || lastMessage?.role !== "assistant" || lastMessage.finish !== "length") return false;
  if (getToolCallsFromMessage(lastMessage)?.length) return false;
  const usedTokens = lastMessage.usage?.total_tokens;
  return usedTokens > 0 && contextLength > 0 && usedTokens < contextLength;
}
