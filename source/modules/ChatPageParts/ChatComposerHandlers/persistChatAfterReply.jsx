import * as Lodash from "lodash";
import { pickOutputSettings } from "../../ChatUtilities.jsx";
import { v4 as uuidv4 } from "uuid";
import { trackVercelEvent } from "../../Account.jsx";
export async function persistChatAfterReply(
  {
    automaticTitle,
    persistMessages,
    scrollChatTo,
    scrollChatThrottled,
    focusTextInput,
    callback19,
    getWelcomeMessages,
    callback30,
    callback31,
    callback32,
    getChatTitle,
    clearDraft,
    chatController,
    chatID,
    chatTitle,
    fallbackCharacter,
    fallbackModel,
    isTemporaryChat,
    isMultiModel: matches,
    isMultiModelResponseShown: matches8,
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
  const callback6 = (value6) => ({
    ...value6,
    outputSettings: pickOutputSettingsResult,
  });
  const callback6Result = callback6({
    ...(typeof args == "string"
      ? {
          role: "user",
          content: args,
        }
      : args),
    uuid: uuidv4(),
    createdAt: new Date(),
  });
  queuedMessages = queuedMessages?.map(callback6);
  const mainChatGenerator = chatController.getMainChatGenerator();
  if (mainChatGenerator) {
    if (mainChatGenerator.canQueueDuringGeneration) {
      [callback6Result, ...(queuedMessages || [])].forEach((item) => {
        mainChatGenerator.addToQueue(item);
      });
      trackVercelEvent("queue-message");
    }
    return;
  }
  const items = [...(persisted ? [] : getWelcomeMessages()), ...messages];
  callback19();
  if (matches) {
    if (matches8) {
      const callback30Result = callback30();
      for (const response of (list = structuredClone([...items]))[
        list.length - 1
      ].responses) {
        if (callback30Result[response.id]) {
          [callback6Result, ...(queuedMessages || [])].forEach((item2) => {
            callback30Result[response.id].addToQueue(item2);
          });
          continue;
        }
        response.messages = [
          ...(response.messages || []),
          {
            ...callback6Result,
            uuid: uuidv4(),
          },
        ];
      }
    } else list = [...items, callback6Result];
    persistMessages(list);
    callback31(list, {
      queuedMessages,
    });
  } else {
    list = [...items, callback6Result];
    persistMessages(list);
    callback32(list, {
      queuedMessages,
    });
  }
  if (!chatTitle && automaticTitle) {
    getChatTitle(list);
  }
  if (matches8) scrollChatThrottled();
  else {
    var list2 = list;
    setTimeout(() => {
      const role = list2[list2.length - 1]?.role;
      if (!(role !== "user" && streaming)) {
        ((value6 = "end", value15) => {
          const elements = document.querySelectorAll(".response-block");
          const element = elements[elements.length - 1];
          scrollChatTo(
            Math.max(
              element?.offsetTop -
                100 +
                (value6 === "end" ? element?.offsetHeight : 0),
              0,
            ),
            true,
            value15,
          );
        })(
          role === "user" ? "end" : "beginning",
          "after_non_streaming_message_" + role,
        );
      }
      focusTextInput();
    }, 200);
  }
}
