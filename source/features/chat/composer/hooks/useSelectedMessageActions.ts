import type { ChatController } from "../../generation/ChatController.ts";
import type { Dispatch, SetStateAction } from "react";
import type { ModelBranch } from "../../../../shared/types";
import type { Message, ToolCall } from "../../../../shared/types";
import { useCallback, useMemo } from "react";

export function useSelectedMessageActions({
  persistMessages,
  chatController,
  messages,
  selectedMessageUUIDs,
  dialogs,
  setSelectMode,
  setSelectedMessageUUIDs,
}: {
  persistMessages: (nextMessages: any) => void;
  chatController: ChatController;
  messages: Message[];
  selectedMessageUUIDs: Set<any>;
  dialogs: Record<string, { isOpen: boolean; setOpen: (nextOpen: boolean) => void }>;
  setSelectMode: (value: (previousSelectMode: boolean) => boolean) => void;
  setSelectedMessageUUIDs: Dispatch<SetStateAction<Set<any>>>;
}) {
  const toolResponsesByID = useMemo(
    () =>
      new Map(
        messages
          .flatMap((message: Message) =>
            message.type === "tm_multi_responses"
              ? message.responses!.flatMap((response: ModelBranch) => response.messages)
              : message,
          )
          .filter((message: Message) => message.role === "tool" && message.tool_call_id)
          .map((item) => [item.tool_call_id, item]),
      ),
    [messages],
  );
  const getToolResultMessage = useCallback(
    (toolCall: ToolCall) => toolResponsesByID.get(toolCall?.id),
    [toolResponsesByID],
  );
  const togglePinnedMessage = useCallback(
    (messageIndex: number) => {
      persistMessages((items: any) => {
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
          dialogs.pinnedMessages.setOpen(false);
        }
        return nextItems;
      });
    },
    [persistMessages],
  );
  const toggleSelectMode = useCallback((messageUUID?: string) => {
    setSelectMode((previousSelectMode: boolean) => {
      if (previousSelectMode) {
        setSelectedMessageUUIDs(new Set<any>());
      } else if (messageUUID) {
        setSelectedMessageUUIDs(new Set([messageUUID]));
      }
      return !previousSelectMode;
    });
  }, []);
  const selectAllMessages = useCallback(() => {
    setSelectedMessageUUIDs(
      new Set(messages.map((message: Message) => message.uuid).filter(Boolean)),
    );
  }, [messages]);
  const deselectAllMessages = useCallback(() => {
    setSelectedMessageUUIDs(new Set<any>());
  }, []);
  const invertSelection = useCallback(() => {
    const messageUUIDs = new Set(messages.map((message: Message) => message.uuid).filter(Boolean));
    setSelectedMessageUUIDs((previousSelectedMessageUUIDs) => {
      const stillSelected = new Set<any>();
      messageUUIDs.forEach((item) => {
        if (!previousSelectedMessageUUIDs.has(item)) {
          stillSelected.add(item);
        }
      });
      return stillSelected;
    });
  }, [messages]);
  const includeSelectedInContext = useCallback(() => {
    const messageUUIDs = Array.from(selectedMessageUUIDs);
    if (messageUUIDs.length !== 0) {
      chatController.excludeMessagesFromContext({
        messageUUIDs,
        exclude: false,
      });
      setSelectedMessageUUIDs(new Set<any>());
      toggleSelectMode();
    }
  }, [selectedMessageUUIDs, chatController, toggleSelectMode]);
  const excludeSelectedFromContext = useCallback(() => {
    const messageUUIDs = Array.from(selectedMessageUUIDs);
    if (messageUUIDs.length !== 0) {
      chatController.excludeMessagesFromContext({
        messageUUIDs,
        exclude: true,
      });
      setSelectedMessageUUIDs(new Set<any>());
      toggleSelectMode();
    }
  }, [selectedMessageUUIDs, chatController, toggleSelectMode]);
  const deleteSelectedMessages = useCallback(() => {
    const selectedUUIDs = Array.from(selectedMessageUUIDs);
    if (selectedUUIDs.length !== 0) {
      chatController.deleteMessagesByUUIDs(selectedUUIDs);
      setSelectedMessageUUIDs(new Set<any>());
      toggleSelectMode();
    }
  }, [selectedMessageUUIDs, chatController, toggleSelectMode]);
  return {
    togglePinnedMessage,
    deleteSelectedMessages,
    deselectAllMessages,
    getToolResultMessage,
    excludeSelectedFromContext,
    toggleSelectMode,
    includeSelectedInContext,
    invertSelection,
    selectAllMessages,
  };
}
