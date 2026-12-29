import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import type { Message, Model, Provider } from "../../../../shared/types";
import { CONTEXT_SUMMARY_PERCENTAGE_THRESHOLD } from "../ModelResponse.ts";
import { getMessageText } from "../../conversation/messageText.ts";
import { selectMessagesToSummarize } from "../requestPreparation.ts";
import { CONTEXT_LIMIT_SUMMARY_PROMPT } from "../../../../shared/constants/ApplicationConstants.ts";
import { requestModelCompletion } from "../../../providers/requestModelCompletion.ts";
import { v4 as uuidv4 } from "uuid";

export async function checkAndSummarizeContextIfNeeded(
  generator: ModelResponseGenerator,
  {
    messages,
    modelInfo,
    providerInfo,
    characterID,
    contextSummarySettings,
  }: {
    messages: Message[];
    modelInfo: Model;
    providerInfo: Provider;
    characterID: string;
    contextSummarySettings: any;
  },
) {
  let overridehostedcompletionendpoint;
  const message = messages[messages.length - 1];
  if (!message)
    return {
      result: "no_action_needed",
    };
  const messageIndex = messages.findLastIndex((message: Message) => message.usage?.total_tokens);
  const lastResponse = messages[messageIndex];
  if (
    !lastResponse ||
    lastResponse.usage!.total_tokens / modelInfo.contextLength <
      CONTEXT_SUMMARY_PERCENTAGE_THRESHOLD ||
    message.type === "tm_context_summary" ||
    messages
      .filter((message: Message) => message.role === "system")
      .map((message: Message) => getMessageText(message.content).length)
      .reduce((accumulator, item) => accumulator + item, 0) >
      messages
        .filter((message: Message) => message.role !== "system")
        .map((message: Message) => getMessageText(message.content).length)
        .reduce((accumulator, item) => accumulator + item, 0)
  )
    return {
      result: "no_action_needed",
    };
  const {
    messages: summarizedMessages,
    summarizedMessagesCount,
    endingMessageUUID,
  } = selectMessagesToSummarize({
    messages,
  });
  const messagesWithSummaryRequest: any = [
    ...summarizedMessages,
    {
      role: "user",
      content: contextSummarySettings?.prompt || CONTEXT_LIMIT_SUMMARY_PROMPT,
    },
  ];
  try {
    await generator._checkTokenUsageLimit({
      modelID: modelInfo.id,
      characterID,
    });
    overridehostedcompletionendpoint = await requestModelCompletion({
      model: modelInfo.modelID,
      modelInfo,
      providerInfo,
      messages: messagesWithSummaryRequest,
      customLLMDependencies: generator.customLLMDependencies,
      options: {
        stream: false,
        contextLengthOverride: modelInfo.contextLength,
        signal: generator.abortController.signal,
        cacheController: generator.cacheController,
        runInBackground: false,
        blobStorageController: generator.blobStorageController,
      },
    });
  } catch (error: any) {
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
  if (overridehostedcompletionendpoint.error || overridehostedcompletionendpoint.code)
    return {
      result: "error",
      error: overridehostedcompletionendpoint.error,
      code: overridehostedcompletionendpoint.code,
      providerStatus: overridehostedcompletionendpoint.status,
    };
  const summaryText = [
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
        content: summaryText,
        contextCutOffAtUUID: endingMessageUUID,
        summarizedMessagesCount,
      },
      usage: overridehostedcompletionendpoint.response?.usage,
      createdAt: new Date(),
    },
  };
}
