import type { Message } from "../../shared/types";
import { getMessageText } from "../chat/conversation/messageText.ts";
import { hasProviderToolCalls } from "./ProviderToolConstants.ts";

export const createProviderToolTimer = () => {
  let result: any;
  let previousText = "";
  return {
    trackStream(message: Message) {
      const now = Date.now();
      const messageText = getMessageText(message.content);
      if (!result && hasProviderToolCalls(message)) {
        result = {
          startedAt: now,
        };
      }
      const hasNewText = !!messageText.trim() && messageText !== previousText;
      if (result && result.finishedAt == null && hasNewText) {
        result = {
          ...result,
          finishedAt: now,
        };
      }
      previousText = messageText;
      return result;
    },
    finish() {
      if (result)
        return {
          ...result,
          finishedAt: result.finishedAt ?? Date.now(),
        };
    },
  };
};
