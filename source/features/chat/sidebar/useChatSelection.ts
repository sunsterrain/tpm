import type { Chat } from "../../../shared/types";
import { useState, useEffect, useCallback, useMemo } from "react";

/** Selecting several chats at once, with shift-click for a range. */
export function useChatSelection(visibleChatIDs: string[]) {
  const [lastSelectedChatID, setLastSelectedChatID] = useState<string | null>(null);
  const [isSelecting, setIsSelecting] = useState(false);
  const [selectedChatIDs, setSelectedChatIDs] = useState<string[]>([]);
  const [isConfirmingBulkDelete, setIsConfirmingBulkDelete] = useState(false);
  useEffect(() => {
    let timeoutID: any;
    if (isConfirmingBulkDelete) {
      timeoutID = setTimeout(() => {
        setIsConfirmingBulkDelete(false);
      }, 2000);
      return () => {
        clearTimeout(timeoutID);
      };
    }
  }, [isConfirmingBulkDelete]);
  const stopSelecting = () => {
    setIsSelecting(false);
    setSelectedChatIDs([]);
  };
  const selectChatRange = useCallback(
    (targetChatID: string, event: any) => {
      const chatIDIndex = lastSelectedChatID
        ? visibleChatIDs.findIndex((chatID: string) => chatID === lastSelectedChatID)
        : -1;
      const visibleChatIDIndex = visibleChatIDs.findIndex(
        (chatID: string) => chatID === targetChatID,
      );
      if (event.shiftKey && chatIDIndex !== -1 && chatIDIndex !== visibleChatIDIndex) {
        setSelectedChatIDs((previousItems) => {
          const rangeChatIDs =
            chatIDIndex < visibleChatIDIndex
              ? visibleChatIDs.slice(chatIDIndex, visibleChatIDIndex + 1)
              : visibleChatIDs.slice(visibleChatIDIndex, chatIDIndex + 1);
          const isLastChatSelected = !!selectedChatIDs.find(
            (chatID) => chatID === lastSelectedChatID,
          );
          let remainingItems = previousItems.filter(
            (previousItem) => !rangeChatIDs.includes(previousItem),
          );
          if (isLastChatSelected) {
            remainingItems = [...remainingItems, ...rangeChatIDs];
          }
          return remainingItems;
        });
      } else {
        setSelectedChatIDs((previousItems) =>
          previousItems.includes(targetChatID)
            ? previousItems.filter((previousItem) => previousItem !== targetChatID)
            : [...previousItems, targetChatID],
        );
      }
      setLastSelectedChatID(targetChatID);
    },
    [visibleChatIDs, lastSelectedChatID, selectedChatIDs],
  );
  const onCheck = useMemo(
    () =>
      isSelecting
        ? (listedChat: Chat, event: any) => {
            if (isSelecting) {
              selectChatRange(listedChat.id, event);
            }
          }
        : null,
    [selectChatRange, isSelecting],
  );
  return {
    isSelecting,
    setIsSelecting,
    selectedChatIDs,
    setSelectedChatIDs,
    isConfirmingBulkDelete,
    setIsConfirmingBulkDelete,
    stopSelecting,
    onCheck,
  };
}
