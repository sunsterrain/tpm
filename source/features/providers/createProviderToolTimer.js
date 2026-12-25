import { getMessageText } from "../chat/conversation/messageText.js";
import { hasProviderToolCalls } from "./ProviderToolConstants.js";

export const createProviderToolTimer = () => {
  let result;
  let messageText2 = "";
  return {
    trackStream(message) {
      const now = Date.now();
      const messageText = getMessageText(message.content);
      if (!result && hasProviderToolCalls(message)) {
        result = {
          startedAt: now,
        };
      }
      const isMissing = !!messageText.trim() && messageText !== messageText2;
      if (result && result.finishedAt == null && isMissing) {
        result = {
          ...result,
          finishedAt: now,
        };
      }
      messageText2 = messageText;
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
