import { useCallback, useMemo } from "react";
import "../../data/ExampleChatData.jsx";
import "../../ChatUtilities.jsx";
export function useChatComposerHandleExcludeFromContext({
  persistMessages,
  chatController,
  messages,
  selectedMessageUUIDs,
  setIsOpen3: setIsOpen,
  setSelectMode,
  setSelectedMessageUUIDs,
}) {
  const value42 = useMemo(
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
    (value6) => value42.get(value6?.id),
    [value42],
  );
  const handlePersistMessages = useCallback(
    (value6) => {
      persistMessages((items) => {
        const items2 = [...items];
        if (items[value6].isPinned) {
          const message = {
            ...items2[value6],
          };
          delete message.isPinned;
          items2[value6] = message;
        } else
          items2[value6] = {
            ...items[value6],
            isPinned: true,
          };
        if (!items2.filter((item) => item.isPinned).length) {
          setIsOpen(false);
        }
        return items2;
      });
    },
    [persistMessages],
  );
  const handleExit = useCallback((value6) => {
    setSelectMode((previousSelectMode) => {
      if (previousSelectMode) {
        setSelectedMessageUUIDs(new Set());
      } else if (value6) {
        setSelectedMessageUUIDs(new Set([value6]));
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
      const set2 = new Set();
      set.forEach((item) => {
        if (!previousSelectedMessageUUIDs.has(item)) {
          set2.add(item);
        }
      });
      return set2;
    });
  }, [messages]);
  const handleIncludeInContext = useCallback(() => {
    const array = Array.from(selectedMessageUUIDs);
    if (array.length !== 0) {
      chatController.excludeMessagesFromContext({
        messageUUIDs: array,
        exclude: false,
      });
      setSelectedMessageUUIDs(new Set());
      handleExit();
    }
  }, [selectedMessageUUIDs, chatController, handleExit]);
  const handleExcludeFromContext = useCallback(() => {
    const array = Array.from(selectedMessageUUIDs);
    if (array.length !== 0) {
      chatController.excludeMessagesFromContext({
        messageUUIDs: array,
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
    callback46: handlePersistMessages,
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
