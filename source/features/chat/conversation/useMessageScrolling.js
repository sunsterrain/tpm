import { useCallback, useImperativeHandle } from "react";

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
    (messageUUID) => {
      if (!messageUUID) return;
      setFocusedMessageUUID(messageUUID);
      const messageIndex = messages.findIndex((message) => message.uuid === messageUUID);
      const isOutsideVisibleRange =
        messageIndex < visibleRange.start || messageIndex > visibleRange.end;
      if (isOutsideVisibleRange && messagesPerLoad) {
        setVisibleRange({
          start: Math.max(messageIndex - parseInt(messagesPerLoad / 2), 0),
          end: Math.min(messageIndex + parseInt(messagesPerLoad / 2)),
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
    ({ messageUUID, selected }) => {
      setSelectedMessageUUIDs((previousSelectedMessageUUIDs) => {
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
    (artifact) => {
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
