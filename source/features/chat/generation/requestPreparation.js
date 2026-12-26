// @ts-check
/** @typedef {import("../../../shared/types").Message} Message */
/** @typedef {import("../../../shared/types").SummarySelection} SummarySelection */

import { cloneValue } from "../../../shared/utils/data.js";

/** Marks the last usable block, so the provider caches everything before it. @param {{ messages: Message[], mode?: string }} options @returns {Message[]} */
export function addPromptCacheControl({ messages, mode }) {
  const preparedMessages = cloneValue(messages);
  const cacheControl = {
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

/** @param {{ messages?: Message[], percentageToCompress?: number }} options @returns {SummarySelection} */
export const selectMessagesToSummarize = ({ messages, percentageToCompress = 0.7 }) => {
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
    .map((message) => message.appliedContextSummary?.summarizedMessagesCount || 1)
    .reduce((accumulator, summarizedMessagesCount) => accumulator + summarizedMessagesCount, 0);
  return {
    messages: messagesToSummarize,
    endingMessageUUID: uuid,
    summarizedMessagesCount: total,
  };
};

export const DEFAULT_QUEUE_DELAY_SECONDS = 1;
