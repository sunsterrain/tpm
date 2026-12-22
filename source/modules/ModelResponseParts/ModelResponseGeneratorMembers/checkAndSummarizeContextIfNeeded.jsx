import {
  CONTEXT_SUMMARY_PERCENTAGE_THRESHOLD,
  UuidUtilitiesApiBinding2,
} from "../../ModelResponse.jsx";
import {
  getMessageText,
  handleMessagesPercentageToCompress,
} from "../../ChatUtilities.jsx";
import { CONTEXT_LIMIT_SUMMARY_PROMPT } from "../../state/ApplicationConstants.jsx";
import { readOVERRIDEHOSTEDCOMPLETIONENDPOINT } from "../../providers/GeminiRequestAdapter.jsx";
export async function checkAndSummarizeContextIfNeeded({
  messages,
  modelInfo,
  providerInfo,
  characterID,
  contextSummarySettings,
}) {
  let value,
    message = messages[messages.length - 1];
  if (!message)
    return {
      result: "no_action_needed",
    };
  let value2 = messages.findLastIndex(
      (message2) => message2.usage?.total_tokens,
    ),
    message3 = messages[value2];
  if (
    !message3 ||
    message3.usage.total_tokens / modelInfo.contextLength <
      CONTEXT_SUMMARY_PERCENTAGE_THRESHOLD ||
    "tm_context_summary" === message.type ||
    messages
      .filter((message2) => "system" === message2.role)
      .map((item) => getMessageText(item.content).length)
      .reduce((accumulator, item) => accumulator + item, 0) >
      messages
        .filter((message2) => "system" !== message2.role)
        .map((item) => getMessageText(item.content).length)
        .reduce((accumulator, item) => accumulator + item, 0)
  )
    return {
      result: "no_action_needed",
    };
  let {
      messages: messages2,
      summarizedMessagesCount,
      endingMessageUUID,
    } = handleMessagesPercentageToCompress({
      messages,
    }),
    _ = [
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
    value = await readOVERRIDEHOSTEDCOMPLETIONENDPOINT({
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
  } catch (error2) {
    if ("AbortError" === error2.name)
      return {
        result: "aborted",
      };
    throw error2;
  }
  if (!value)
    return {
      result: "aborted",
    };
  if (value.error || value.code)
    return {
      result: "error",
      error: value.error,
      code: value.code,
      providerStatus: value.status,
    };
  let joined = [
    "<CONVERSATION_SUMMARY>",
    getMessageText(value.response.content)?.replace(
      /<\/?CONVERSATION_SUMMARY>/g,
      "",
    ),
    "</CONVERSATION_SUMMARY>",
  ].join("\n");
  return {
    result: "context_summary_added",
    summaryMessage: {
      uuid: (0, UuidUtilitiesApiBinding2.f)(),
      type: "tm_context_summary",
      contextSummary: {
        content: joined,
        contextCutOffAtUUID: endingMessageUUID,
        summarizedMessagesCount,
      },
      usage: value.response?.usage,
      createdAt: new Date(),
    },
  };
}
