import { getMessageText } from "../../../ChatUtilities.jsx";
import { hasProviderToolCalls } from "../../ProviderToolConstants.jsx";
export const GeminiRequestAdapter = () => {
  let result,
    text2 = "";
  return {
    trackStream(value) {
      let now = Date.now(),
        messageText = getMessageText(value.content);
      !result &&
        hasProviderToolCalls(value) &&
        (result = {
          startedAt: now,
        });
      let isMissing = !!messageText.trim() && messageText !== text2;
      result &&
        null == result.finishedAt &&
        isMissing &&
        (result = {
          ...result,
          finishedAt: now,
        });
      text2 = messageText;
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
