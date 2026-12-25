import { useCallback, useMemo } from "react";
import "../../data/ExampleChatData.jsx";
import "../../ChatUtilities.jsx";
export function useChatComposerHandleExcludeFromContext({
  persistMessages,
  chatController,
  messages,
  selectedMessageUUIDs,
  setIsPinnedMessagesOpen,
  setSelectMode,
  setSelectedMessageUUIDs,
}) {
  const toolResponsesByID = useMemo(
    () =>
      new Map(
        messages
          .flatMap((message) =>
            message.type === "tm_multi_responses"
              ? message.responses.flatMap((response) => response.messages)
              : message,
          )
          .filter((message) => message.role === "tool" && message.tool_call_id)
          .map((item) => [item.tool_call_id, item]),
      ),
    [messages],
  );
  const getToolResultMessage = useCallback(
    (toolCall) => toolResponsesByID.get(toolCall?.id),
    [toolResponsesByID],
  );
  const handlePersistMessages = useCallback(
    (messageIndex) => {
      persistMessages((items) => {
        const nextItems = [...items];
        if (items[messageIndex].isPinned) {
          const message = {
            ...nextItems[messageIndex],
          };
          delete message.isPinned;
          nextItems[messageIndex] = message;
        } else
          nextItems[messageIndex] = {
            ...items[messageIndex],
            isPinned: true,
          };
        if (!nextItems.filter((nextItem) => nextItem.isPinned).length) {
          setIsPinnedMessagesOpen(false);
        }
        return nextItems;
      });
    },
    [persistMessages],
  );
  const handleExit = useCallback((messageUUID) => {
    setSelectMode((previousSelectMode) => {
      if (previousSelectMode) {
        setSelectedMessageUUIDs(new Set());
      } else if (messageUUID) {
        setSelectedMessageUUIDs(new Set([messageUUID]));
      }
      return !previousSelectMode;
    });
  }, []);
  const handleSelectAll = useCallback(() => {
    setSelectedMessageUUIDs(
      new Set(messages.map((message) => message.uuid).filter(Boolean)),
    );
  }, [messages]);
  const dx = useCallback(() => {
    setSelectedMessageUUIDs(new Set());
  }, []);
  const handleInvertSelections = useCallback(() => {
    const set = new Set(
      messages.map((message) => message.uuid).filter(Boolean),
    );
    setSelectedMessageUUIDs((previousSelectedMessageUUIDs) => {
      const stillSelected = new Set();
      set.forEach((item) => {
        if (!previousSelectedMessageUUIDs.has(item)) {
          stillSelected.add(item);
        }
      });
      return stillSelected;
    });
  }, [messages]);
  const handleIncludeInContext = useCallback(() => {
    const messageUUIDs = Array.from(selectedMessageUUIDs);
    if (messageUUIDs.length !== 0) {
      chatController.excludeMessagesFromContext({
        messageUUIDs,
        exclude: false,
      });
      setSelectedMessageUUIDs(new Set());
      handleExit();
    }
  }, [selectedMessageUUIDs, chatController, handleExit]);
  const handleExcludeFromContext = useCallback(() => {
    const messageUUIDs = Array.from(selectedMessageUUIDs);
    if (messageUUIDs.length !== 0) {
      chatController.excludeMessagesFromContext({
        messageUUIDs,
        exclude: true,
      });
      setSelectedMessageUUIDs(new Set());
      handleExit();
    }
  }, [selectedMessageUUIDs, chatController, handleExit]);
  const db = useCallback(() => {
    const array = Array.from(selectedMessageUUIDs);
    if (array.length !== 0) {
      chatController.deleteMessagesByUUIDs(array);
      setSelectedMessageUUIDs(new Set());
      handleExit();
    }
  }, [selectedMessageUUIDs, chatController, handleExit]);
  return {
    togglePinnedMessage: handlePersistMessages,
    db,
    dx,
    getToolResultMessage,
    handleExcludeFromContext,
    handleExit,
    handleIncludeInContext,
    handleInvertSelections,
    handleSelectAll,
  };
}
