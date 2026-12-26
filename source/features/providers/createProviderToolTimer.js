import { getMessageText } from "../chat/conversation/messageText.js";
import { hasProviderToolCalls } from "./ProviderToolConstants.js";

export const createProviderToolTimer = () => {
  let result;
  let previousText = "";
  return {
    trackStream(message) {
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
