import { useCallback } from "react";
import ExampleChatData from "../../history/ExampleChatData.js";
import { canContinueResponse } from "../canContinueResponse.js";

/** What the open conversation shows: its visible messages, open details and reply status. */
export function useChatView({ composer, page, loading }) {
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
    (index) => {
      const message = messages[index];
      if (message) {
        messageHistoryRef.current?.scrollToMessageUUID(message.uuid);
      }
    },
    [messages],
  );
  const openToolCall = useCallback(({ toolCall, message }) => {
    composer.setOpenedToolCall({ toolCall, message });
  }, []);
  const showResponseInfo = useCallback((response) => {
    composer.setResponseInfo(response);
  }, []);
  const checkIsExampleChat = () => {
    const chats = exampleChats?.length ? exampleChats : ExampleChatData.chats;
    return chats.some((chat) => chat.chatID === chatID);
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
