import * as Lodash from "lodash";
import { pickOutputSettings } from "../../generation/prompts.js";
import { v4 as uuidv4 } from "uuid";
import { trackVercelEvent } from "../../../account/accountHelpers.js";

export async function persistChatAfterReply(
  {
    automaticTitle,
    persistMessages,
    scrollChatTo,
    scrollChatThrottled,
    focusTextInput,
    showRecentMessages,
    getWelcomeMessages,
    getActiveResponseGenerators,
    requestMultiResponses,
    getMainResponse,
    getChatTitle,
    clearDraft,
    chatController,
    chatID,
    chatTitle,
    fallbackCharacter,
    fallbackModel,
    isTemporaryChat,
    isMultiModel,
    isMultiModelResponseShown,
    messages,
    modelInfo,
    onNewChatPersisted,
    onTemporaryChatStarted,
    persisted,
    selectedMultimodelIDs,
    setPersisted,
    setState,
    isStreaming: streaming,
    activeModelParameters,
  },
  args,
  { queuedMessages, attachments } = {},
) {
  let list;
  if (!persisted) {
    setPersisted(true);
    if (isTemporaryChat) await onTemporaryChatStarted(chatID);
    else {
      clearDraft();
      setState(chatID);
      await onNewChatPersisted({
        id: chatID,
        model: fallbackModel,
        modelInfo: Lodash.default.pick(modelInfo, ["title", "id", "iconUrl"]),
        character: fallbackCharacter
          ? Lodash.default.pick(fallbackCharacter, ["id", "title", "avatarURL"])
          : null,
        chatParams: activeModelParameters,
        selectedMultimodelIDs,
        messages: [],
        createdAt: new Date(),
        updatedAt: new Date(),
        syncedAt: null,
      });
    }
  }
  await chatController.saveAttachments(attachments);
  const pickOutputSettingsResult =
    pickOutputSettings(activeModelParameters) || {};
  const withOutputSettings = (queuedMessage) => ({
    ...queuedMessage,
    outputSettings: pickOutputSettingsResult,
  });
  const withOutputSettingsResult = withOutputSettings({
    ...(typeof args == "string"
      ? {
          role: "user",
          content: args,
        }
      : args),
    uuid: uuidv4(),
    createdAt: new Date(),
  });
  queuedMessages = queuedMessages?.map(withOutputSettings);
  const mainChatGenerator = chatController.getMainChatGenerator();
  if (mainChatGenerator) {
    if (mainChatGenerator.canQueueDuringGeneration) {
      [withOutputSettingsResult, ...(queuedMessages || [])].forEach((item) => {
        mainChatGenerator.addToQueue(item);
      });
      trackVercelEvent("queue-message");
    }
    return;
  }
  const items = [...(persisted ? [] : getWelcomeMessages()), ...messages];
  showRecentMessages();
  if (isMultiModel) {
    if (isMultiModelResponseShown) {
      const activeResponseGenerators = getActiveResponseGenerators();
      list = structuredClone([...items]);
      for (const response of list[list.length - 1].responses) {
        if (activeResponseGenerators[response.id]) {
          [withOutputSettingsResult, ...(queuedMessages || [])].forEach(
            (queuedMessage) => {
              activeResponseGenerators[response.id].addToQueue(queuedMessage);
            },
          );
          continue;
        }
        response.messages = [
          ...(response.messages || []),
          {
            ...withOutputSettingsResult,
            uuid: uuidv4(),
          },
        ];
      }
    } else list = [...items, withOutputSettingsResult];
    persistMessages(list);
    requestMultiResponses(list, {
      queuedMessages,
    });
  } else {
    list = [...items, withOutputSettingsResult];
    persistMessages(list);
    getMainResponse(list, {
      queuedMessages,
    });
  }
  if (!chatTitle && automaticTitle) {
    getChatTitle(list);
  }
  if (isMultiModelResponseShown) scrollChatThrottled();
  else {
    var messagesSnapshot = list;
    setTimeout(() => {
      const role = messagesSnapshot[messagesSnapshot.length - 1]?.role;
      if (!(role !== "user" && streaming)) {
        const scrollToLastResponse = (position = "end", force) => {
          const elements = document.querySelectorAll(".response-block");
          const element = elements[elements.length - 1];
          scrollChatTo(
            Math.max(
              element?.offsetTop -
                100 +
                (position === "end" ? element?.offsetHeight : 0),
              0,
            ),
            true,
            force,
          );
        };
        scrollToLastResponse(
          role === "user" ? "end" : "beginning",
          "after_non_streaming_message_" + role,
        );
      }
      focusTextInput();
    }, 200);
  }
}
