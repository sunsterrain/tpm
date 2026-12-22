import { CONTEXT_SUMMARY_PERCENTAGE_THRESHOLD } from "../../ModelResponse.jsx";
import {
  getMessageText,
  handleMessagesPercentageToCompress,
} from "../../ChatUtilities.jsx";
import { CONTEXT_LIMIT_SUMMARY_PROMPT } from "../../state/ApplicationConstants.jsx";
import { readOVERRIDEHOSTEDCOMPLETIONENDPOINT } from "../../providers/GeminiRequestAdapter.jsx";
import { v4 as uuidv4 } from "uuid";
export async function checkAndSummarizeContextIfNeeded({
  messages,
  modelInfo,
  providerInfo,
  characterID,
  contextSummarySettings,
}) {
  let overridehostedcompletionendpoint;
  const message = messages[messages.length - 1];
  if (!message)
    return {
      result: "no_action_needed",
    };
  const messageIndex = messages.findLastIndex(
    (message) => message.usage?.total_tokens,
  );
  const message3 = messages[messageIndex];
  if (
    !message3 ||
    message3.usage.total_tokens / modelInfo.contextLength <
      CONTEXT_SUMMARY_PERCENTAGE_THRESHOLD ||
    message.type === "tm_context_summary" ||
    messages
      .filter((message) => message.role === "system")
      .map((message) => getMessageText(message.content).length)
      .reduce((accumulator, item) => accumulator + item, 0) >
      messages
        .filter((message) => message.role !== "system")
        .map((message) => getMessageText(message.content).length)
        .reduce((accumulator, item) => accumulator + item, 0)
  )
    return {
      result: "no_action_needed",
    };
  const {
    messages: messages2,
    summarizedMessagesCount,
    endingMessageUUID,
  } = handleMessagesPercentageToCompress({
    messages,
  });
  const _ = [
    ...messages2,
    {
      role: "user",
      content: contextSummarySettings?.prompt || CONTEXT_LIMIT_SUMMARY_PROMPT,
    },
  ];
  try {
    await this._checkTokenUsageLimit({
      modelID: modelInfo.id,
      characterID,
    });
    overridehostedcompletionendpoint =
      await readOVERRIDEHOSTEDCOMPLETIONENDPOINT({
        model: modelInfo.modelID,
        modelInfo,
        providerInfo,
        messages: _,
        customLLMDependencies: this.customLLMDependencies,
        options: {
          stream: false,
          contextLengthOverride: modelInfo.contextLength,
          signal: this.abortController.signal,
          cacheController: this.cacheController,
          runInBackground: false,
          blobStorageController: this.blobStorageController,
        },
      });
  } catch (error) {
    if (error.name === "AbortError")
      return {
        result: "aborted",
      };
    throw error;
  }
  if (!overridehostedcompletionendpoint)
    return {
      result: "aborted",
    };
  if (
    overridehostedcompletionendpoint.error ||
    overridehostedcompletionendpoint.code
  )
    return {
      result: "error",
      error: overridehostedcompletionendpoint.error,
      code: overridehostedcompletionendpoint.code,
      providerStatus: overridehostedcompletionendpoint.status,
    };
  const joined = [
    "<CONVERSATION_SUMMARY>",
    getMessageText(overridehostedcompletionendpoint.response.content)?.replace(
      /<\/?CONVERSATION_SUMMARY>/g,
      "",
    ),
    "</CONVERSATION_SUMMARY>",
  ].join("\n");
  return {
    result: "context_summary_added",
    summaryMessage: {
      uuid: uuidv4(),
      type: "tm_context_summary",
      contextSummary: {
        content: joined,
        contextCutOffAtUUID: endingMessageUUID,
        summarizedMessagesCount,
      },
      usage: overridehostedcompletionendpoint.response?.usage,
      createdAt: new Date(),
    },
  };
}
