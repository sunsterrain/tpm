import type { Composer, ComposerPage } from "../composerTypes.ts";
import type { Chat, Message, ToolCall } from "../../../../shared/types";
import { useCallback } from "react";
import ExampleChatData from "../../history/ExampleChatData.ts";
import { canContinueResponse } from "../canContinueResponse.ts";

/** What the open conversation shows: its visible messages, open details and reply status. */
export function useChatView({
  composer,
  page,
  loading,
}: {
  composer: Composer;
  page: ComposerPage;
  loading: boolean;
}) {
  const { chatController, chatID } = page;
  const { deltaMessage, messageHistoryRef, messages, numberOfMessagesToLoad, scrollChatThrottled } =
    composer;
  const { focusTextInput, lastMessage } = composer.composerInput;
  const { exampleChats, setSkippedMessagesCount } = composer.composerState;

  const showRecentMessages = useCallback(() => {
    if (numberOfMessagesToLoad) {
      messageHistoryRef.current?.setVisibleMessagesRange({
        start: Math.max(messages.length - numberOfMessagesToLoad, 0),
        end: Infinity,
      });
    }
  }, [numberOfMessagesToLoad, messages]);
  const clearChatContext = useCallback(() => {
    chatController.clearContext();
    setSkippedMessagesCount(0);
    scrollChatThrottled();
    showRecentMessages();
    setTimeout(() => {
      focusTextInput();
    }, 200);
  }, [chatController, focusTextInput, showRecentMessages, scrollChatThrottled]);
  const scrollToMessageIndex = useCallback(
    (index: number) => {
      const message = messages[index];
      if (message) {
        messageHistoryRef.current?.scrollToMessageUUID(message.uuid);
      }
    },
    [messages],
  );
  const openToolCall = useCallback(
    ({ toolCall, message }: { toolCall: ToolCall; message: Message }) => {
      composer.setOpenedToolCall({ toolCall, message });
    },
    [],
  );
  const showResponseInfo = useCallback((response: Response) => {
    composer.setResponseInfo(response);
  }, []);
  const checkIsExampleChat = () => {
    const chats = exampleChats?.length ? exampleChats : ExampleChatData.chats;
    return chats.some((chat: Chat) => chat.chatID === chatID);
  };
  const streamedContent =
    deltaMessage?.content ||
    deltaMessage?.reasoning_content ||
    deltaMessage?.function_call ||
    deltaMessage?.tool_calls;

  return {
    canContinueResponse: canContinueResponse({
      lastMessage,
      contextLength: composer.chatModel.modelInfo.contextLength,
      isBusy: loading || !!streamedContent,
    }),
    checkIsExampleChat,
    clearChatContext,
    openToolCall,
    scrollToMessageIndex,
    showRecentMessages,
    showResponseInfo,
    streamedContent,
  };
}
