import * as React from "react";
import ExampleChatData from "../../data/ExampleChatData.jsx";
import {
  isChatFeatureEnabled,
  getToolCallsFromMessage,
} from "../../ChatUtilities.jsx";
export function useChatComposerHandleExcludeFromContext({
  callback,
  chatController,
  messages,
  selectedMessageUUIDs,
  setIsOpen3,
  setSelectMode,
  setSelectedMessageUUIDs,
}) {
  let value42 = React.useMemo(
    () =>
      new Map(
        messages
          .flatMap((message) =>
            message.type === "tm_multi_responses"
              ? message.responses.flatMap((response2) => response2.messages)
              : message,
          )
          .filter((item) => item.role === "tool" && item.tool_call_id)
          .map((item) => [item.tool_call_id, item]),
      ),
    [messages],
  );
  let getToolResultMessage = React.useCallback(
    (value6) => value42.get(value6?.id),
    [value42],
  );
  let callback46 = React.useCallback(
    (value6) => {
      callback((items) => {
        let items2 = [...items];
        if (items[value6].isPinned) {
          let options2 = {
            ...items2[value6],
          };
          delete options2.isPinned;
          items2[value6] = options2;
        } else
          items2[value6] = {
            ...items[value6],
            isPinned: true,
          };
        items2.filter((item) => item.isPinned).length || setIsOpen3(false);
        return items2;
      });
    },
    [callback],
  );
  let handleExit = React.useCallback((value6) => {
    setSelectMode((previousSelectMode) => {
      previousSelectMode
        ? setSelectedMessageUUIDs(new Set())
        : value6 && setSelectedMessageUUIDs(new Set([value6]));
      return !previousSelectMode;
    });
  }, []);
  let handleSelectAll = React.useCallback(() => {
    setSelectedMessageUUIDs(
      new Set(messages.map((message) => message.uuid).filter(Boolean)),
    );
  }, [messages]);
  let dx = React.useCallback(() => {
    setSelectedMessageUUIDs(new Set());
  }, []);
  let handleInvertSelections = React.useCallback(() => {
    let set = new Set(messages.map((message) => message.uuid).filter(Boolean));
    setSelectedMessageUUIDs((previousSelectedMessageUUIDs) => {
      let set2 = new Set();
      set.forEach((item) => {
        previousSelectedMessageUUIDs.has(item) || set2.add(item);
      });
      return set2;
    });
  }, [messages]);
  let handleIncludeInContext = React.useCallback(() => {
    let array = Array.from(selectedMessageUUIDs);
    if (array.length !== 0) {
      chatController.excludeMessagesFromContext({
        messageUUIDs: array,
        exclude: false,
      });
      setSelectedMessageUUIDs(new Set());
      handleExit();
    }
  }, [selectedMessageUUIDs, chatController, handleExit]);
  let handleExcludeFromContext = React.useCallback(() => {
    let array = Array.from(selectedMessageUUIDs);
    if (array.length !== 0) {
      chatController.excludeMessagesFromContext({
        messageUUIDs: array,
        exclude: true,
      });
      setSelectedMessageUUIDs(new Set());
      handleExit();
    }
  }, [selectedMessageUUIDs, chatController, handleExit]);
  let db = React.useCallback(() => {
    let array = Array.from(selectedMessageUUIDs);
    if (array.length !== 0) {
      chatController.deleteMessagesByUUIDs(array);
      setSelectedMessageUUIDs(new Set());
      handleExit();
    }
  }, [selectedMessageUUIDs, chatController, handleExit]);
  return {
    callback46,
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
