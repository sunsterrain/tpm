import type { ChatController } from "../../generation/ChatController.ts";
import type {
  Agent,
  Attachment,
  Message,
  Model,
  ModelParameters,
  Chat,
} from "../../../../shared/types";
import * as Lodash from "lodash";
import { pickOutputSettings } from "../../generation/prompts.ts";
import { v4 as uuidv4 } from "uuid";
import { trackVercelEvent } from "../../../account/accountHelpers.ts";
import type { ContentPart } from "../../../../shared/types";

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
    setDraftKey,
    isStreaming: streaming,
    activeModelParameters,
  }: {
    automaticTitle: boolean;
    persistMessages: (nextMessages: Message[]) => void;
    scrollChatTo: (...args: any[]) => any;
    scrollChatThrottled: () => any;
    focusTextInput: () => any;
    showRecentMessages: () => void;
    getWelcomeMessages: () => any;
    getActiveResponseGenerators: () => any;
    requestMultiResponses: (...args: any[]) => any;
    getMainResponse: (...args: any[]) => any;
    getChatTitle: (messages: Message[]) => Promise<any>;
    clearDraft: () => void;
    chatController: ChatController;
    chatID: string;
    chatTitle: string;
    fallbackCharacter: Agent;
    fallbackModel: string;
    isTemporaryChat: boolean;
    isMultiModel: boolean;
    isMultiModelResponseShown: boolean;
    messages: Message[];
    modelInfo: Model;
    onNewChatPersisted: (chat: Chat) => void;
    onTemporaryChatStarted: (id: string) => void;
    persisted: boolean;
    selectedMultimodelIDs: string[];
    setPersisted: (value: boolean) => void;
    setDraftKey: (value: string) => void;
    isStreaming: boolean;
    activeModelParameters: ModelParameters;
  },
  args: string | ContentPart[],
  { queuedMessages, attachments }: { queuedMessages?: Message[]; attachments?: Attachment[] } = {},
) {
  let messagesToSave;
  if (!persisted) {
    setPersisted(true);
    if (isTemporaryChat) await onTemporaryChatStarted(chatID);
    else {
      clearDraft();
      setDraftKey(chatID);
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
  await chatController.saveAttachments(attachments!);
  const pickOutputSettingsResult = pickOutputSettings(activeModelParameters) || {};
  const withOutputSettings = (queuedMessage: any) => ({
    ...queuedMessage,
    outputSettings: pickOutputSettingsResult,
  });
  const initialMessage = withOutputSettings({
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
      [initialMessage, ...(queuedMessages || [])].forEach((item) => {
        mainChatGenerator.addToQueue(item);
      });
      trackVercelEvent("queue-message");
    }
    return;
  }
  const savedMessages = [...(persisted ? [] : getWelcomeMessages()), ...messages];
  showRecentMessages();
  if (isMultiModel) {
    if (isMultiModelResponseShown) {
      const activeResponseGenerators = getActiveResponseGenerators();
      messagesToSave = structuredClone([...savedMessages]);
      for (const response of messagesToSave[messagesToSave.length - 1].responses) {
        if (activeResponseGenerators[response.id]) {
          [initialMessage, ...(queuedMessages || [])].forEach((queuedMessage) => {
            activeResponseGenerators[response.id].addToQueue(queuedMessage);
          });
          continue;
        }
        response.messages = [
          ...(response.messages || []),
          {
            ...initialMessage,
            uuid: uuidv4(),
          },
        ];
      }
    } else messagesToSave = [...savedMessages, initialMessage];
    persistMessages(messagesToSave);
    requestMultiResponses(messagesToSave, {
      queuedMessages,
    });
  } else {
    messagesToSave = [...savedMessages, initialMessage];
    persistMessages(messagesToSave);
    getMainResponse(messagesToSave, {
      queuedMessages,
    });
  }
  if (!chatTitle && automaticTitle) {
    getChatTitle(messagesToSave);
  }
  if (isMultiModelResponseShown) scrollChatThrottled();
  else {
    const messagesSnapshot = messagesToSave;
    setTimeout(() => {
      const role = messagesSnapshot[messagesSnapshot.length - 1]?.role;
      if (!(role !== "user" && streaming)) {
        const scrollToLastResponse = (position = "end", force: string) => {
          const elements: any = document.querySelectorAll(".response-block");
          const lastElement = elements[elements.length - 1];
          scrollChatTo(
            Math.max(
              lastElement?.offsetTop - 100 + (position === "end" ? lastElement?.offsetHeight : 0),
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
