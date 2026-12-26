import type { Message, SummarySelection } from "../../../shared/types";
import { cloneValue } from "../../../shared/utils/data.ts";

/** Marks the last usable block, so the provider caches everything before it. */
export function addPromptCacheControl({
  messages,
  mode,
}: {
  messages: Message[];
  mode?: string;
}): Message[] {
  const preparedMessages = cloneValue(messages);
  const cacheControl: { type: "ephemeral"; ttl?: string } = {
    type: "ephemeral",
    ttl: mode,
  };
  for (let index = preparedMessages.length - 1; index >= 0; index--) {
    const listEntry = preparedMessages[index];
    if (typeof listEntry.content == "string" && listEntry.content.trim()) {
      listEntry.content = [
        {
          type: "text",
          text: listEntry.content,
          cache_control: cacheControl,
        },
      ];
      break;
    }
    if (Array.isArray(listEntry.content)) {
      for (let partIndex = listEntry.content.length - 1; partIndex >= 0; partIndex--) {
        const contentPart = listEntry.content[partIndex];
        if (
          contentPart.type !== "thinking" &&
          (contentPart.type !== "text" ||
            typeof contentPart.text != "string" ||
            contentPart.text.trim())
        ) {
          listEntry.content[partIndex] = {
            ...contentPart,
            cache_control: cacheControl,
          };
          return preparedMessages;
        }
      }
    }
  }
  return preparedMessages;
}

export const selectMessagesToSummarize = ({
  messages,
  percentageToCompress = 0.7,
}: {
  messages?: Message[];
  percentageToCompress?: number;
}): SummarySelection => {
  if (!messages || messages.length === 0)
    return {
      messages: [],
      endingMessageUUID: null,
      summarizedMessagesCount: 0,
    };
  const compressUntilIndex = Math.floor(messages.length * percentageToCompress);
  const messagesToSummarize = messages.slice(0, compressUntilIndex + 1);
  while (
    messagesToSummarize.length > 0 &&
    messagesToSummarize[messagesToSummarize.length - 1].role !== "assistant"
  )
    messagesToSummarize.pop();
  const uuid =
    messagesToSummarize.length > 0
      ? messagesToSummarize[messagesToSummarize.length - 1].uuid
      : null;
  const total = messages
    .slice(0, messagesToSummarize.length)
    .map((message: Message) => message.appliedContextSummary?.summarizedMessagesCount || 1)
    .reduce(
      (accumulator: any, summarizedMessagesCount: any) => accumulator + summarizedMessagesCount,
      0,
    );
  return {
    messages: messagesToSummarize,
    endingMessageUUID: uuid,
    summarizedMessagesCount: total,
  };
};

export const DEFAULT_QUEUE_DELAY_SECONDS = 1;
