import { useEffect } from "react";
import type { useChatComposerState } from "./useChatComposerState.ts";

/** Keeps the last message tall enough for a new prompt to scroll to the top of the chat. */
export function useLastMessageMinHeight(composer: ReturnType<typeof useChatComposerState>) {
  const { chatMessagesScrollerRef, messages } = composer;
  const { composerContainerRef } = composer.composerInput;
  const { setLastMessageMinHeight } = composer.composerState;

  const updateLastMessageMinHeight = () => {
    const elements: any = document.querySelectorAll(".dynamic-chat-content-container > *");
    if (elements.length === 0) {
      setLastMessageMinHeight(1);
      return;
    }
    const composerHeight = composerContainerRef.current?.offsetHeight || 0;
    const scrollerHeight = chatMessagesScrollerRef.current?.clientHeight || 0;
    const lastElementHeight = elements[elements.length - 1]?.offsetHeight || 0;
    const freeHeight = scrollerHeight - composerHeight - lastElementHeight - 100;
    setLastMessageMinHeight(Math.max(1, Math.min(freeHeight, window.innerHeight)));
  };

  useEffect(() => {
    setTimeout(() => {
      updateLastMessageMinHeight();
    }, 0);
  }, [messages]);

  return updateLastMessageMinHeight;
}
