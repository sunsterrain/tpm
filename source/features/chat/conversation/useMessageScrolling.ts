import { type Dispatch, type SetStateAction, useCallback, useImperativeHandle } from "react";
import type { Message } from "../../../shared/types";

/** What the chat can ask the list of messages to do. */
export interface MessageHistoryHandle {
  scrollToMessageUUID: (messageUUID: string) => void;
  showMoreMessages: () => void;
  setVisibleMessagesRange: Dispatch<SetStateAction<{ start: number; end: number }>>;
}

/** Loads more messages and scrolls to a message, also when it is not loaded yet. */
export function useMessageScrolling({
  chatScrollerRef,
  setVisibleRange,
  messagesPerLoad,
  messages,
  setFocusedMessageUUID,
  visibleRange,
  setSelectedMessageUUIDs,
  setArtifactsPinned,
  selectArtifact,
  ref,
}: {
  chatScrollerRef: { current: any };
  setVisibleRange: Dispatch<SetStateAction<{ start: number; end: number }>>;
  messagesPerLoad: number;
  messages: Message[];
  setFocusedMessageUUID: (value: any) => void;
  visibleRange: { start: number; end: number };
  setSelectedMessageUUIDs: (value: any) => void;
  setArtifactsPinned: (value: boolean) => void;
  selectArtifact: (value: string) => void;
  ref: { current: any };
}) {
  const showMoreMessages = useCallback(
    (direction = "previous") => {
      if (chatScrollerRef?.current) {
        chatScrollerRef.current.scrollTo({
          top: chatScrollerRef.current.scrollTop + 1,
        });
      }
      if (direction === "previous") {
        setVisibleRange((previousVisibleRange) => ({
          start: Math.max(previousVisibleRange.start - messagesPerLoad, 0),
          end: previousVisibleRange.end,
        }));
      }
      if (direction === "next") {
        setVisibleRange((previousVisibleRange) => ({
          start: previousVisibleRange.start,
          end: Math.min(previousVisibleRange.end + messagesPerLoad, messages.length - 1),
        }));
      }
    },
    [chatScrollerRef, messagesPerLoad, messages.length],
  );
  const scrollToMessageUUID = useCallback(
    (messageUUID: string) => {
      if (!messageUUID) return;
      setFocusedMessageUUID(messageUUID);
      const messageIndex = messages.findIndex((message: Message) => message.uuid === messageUUID);
      const isOutsideVisibleRange =
        messageIndex < visibleRange.start || messageIndex > visibleRange.end;
      if (isOutsideVisibleRange && messagesPerLoad) {
        setVisibleRange({
          start: Math.max(messageIndex - Math.trunc(messagesPerLoad / 2), 0),
          end: Math.min(messageIndex + Math.trunc(messagesPerLoad / 2)),
        });
      }
      setTimeout(() => {
        const messageElement =
          document.querySelector(`.message-id-${messageUUID}`) ||
          document.querySelector(`.message-index-${messageIndex}`) ||
          document.querySelector(`[data-activity-message-uuids~="${CSS.escape(messageUUID)}"]`);
        if (!messageElement) return;
        messageElement.scrollIntoView(
          isOutsideVisibleRange
            ? {}
            : {
                behavior: "smooth",
              },
        );
        if (!messageElement?.children?.[0]) return;
        const highlightClasses = ["blink-focus", "bg-gray-50", "dark:bg-white/5"];
        highlightClasses.forEach((item) => messageElement.children[0].classList.add(item));
        setTimeout(() => {
          highlightClasses.forEach((item) => messageElement.children[0].classList.remove(item));
        }, 2000);
      }, 150);
    },
    [visibleRange, messages, messagesPerLoad],
  );
  const handleResponseSelected = useCallback(
    ({ messageUUID, selected }: { messageUUID: string; selected: boolean }) => {
      setSelectedMessageUUIDs((previousSelectedMessageUUIDs: Iterable<string>) => {
        const messageUUIDs = new Set(previousSelectedMessageUUIDs);
        if (selected) {
          messageUUIDs.add(messageUUID);
        } else {
          messageUUIDs.delete(messageUUID);
        }
        return messageUUIDs;
      });
    },
    [setSelectedMessageUUIDs],
  );
  const handlePinArtifact = useCallback(
    (artifact: any) => {
      setArtifactsPinned(true);
      selectArtifact(artifact);
    },
    [setArtifactsPinned, selectArtifact],
  );
  useImperativeHandle(
    ref,
    () => ({
      scrollToMessageUUID,
      showMoreMessages,
      setVisibleMessagesRange: setVisibleRange,
    }),
    [scrollToMessageUUID, showMoreMessages],
  );
  return { showMoreMessages, handleResponseSelected, handlePinArtifact };
}
