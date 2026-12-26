import { useKeyboardShortcuts } from "../../settings/appPreferences.js";
import { keyboardShortcuts } from "../../settings/settingsDefaults.js";
import { useRef, useCallback } from "react";
import { trackVercelEvent } from "../../account/accountHelpers.js";
import { useKeyboardShortcut } from "../useKeyboardShortcut.js";

/** The header actions and the keyboard shortcuts that run them. */
export function useHeaderShortcuts({
  setShowChatMinimap,
  onShareChat,
  onResetChat,
  onClearContext,
  onToggleChatInfo,
  onToggleSelectMode,
}) {
  const [savedShortcuts] = useKeyboardShortcuts(keyboardShortcuts);
  const shortcuts = {
    ...keyboardShortcuts,
    ...savedShortcuts,
  };
  const buttonRef = useRef(null);
  const toggleChatMinimap = useCallback((event) => {
    event.preventDefault();
    event.stopPropagation();
    setShowChatMinimap((previousFlag) => !previousFlag);
  }, []);
  const handleClose = useCallback(() => {
    setShowChatMinimap(false);
  }, []);
  const runAction = (id, event) => {
    if (id === "share") {
      trackVercelEvent("action-buttons", {
        type: "share",
      });
      return onShareChat();
    }
    if (id === "reset-chat") {
      trackVercelEvent("action-buttons", {
        type: "reset-chat",
      });
      return onResetChat();
    }
    if (id === "clear-context") {
      trackVercelEvent("action-buttons", {
        type: "clear-context",
      });
      return onClearContext();
    }
    if (id === "minimap") {
      trackVercelEvent("action-buttons", {
        type: "minimap",
      });
      return toggleChatMinimap(event);
    }
    if (id === "chat-info") {
      trackVercelEvent("action-buttons", {
        type: "chat-info",
      });
      onToggleChatInfo();
      return;
    }
    if (id === "select-mode") {
      trackVercelEvent("action-buttons", {
        type: "select-mode",
      });
      return onToggleSelectMode ? onToggleSelectMode() : undefined;
    }
  };
  useKeyboardShortcut(
    `mod+alt+${shortcuts.resetChat}`,
    () => {
      runAction("reset-chat");
    },
    {
      enabled: !!shortcuts.resetChat,
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  useKeyboardShortcut(
    `mod+alt+${shortcuts.share}`,
    () => {
      runAction("share");
    },
    {
      enabled: !!shortcuts.share,
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  useKeyboardShortcut(
    `mod+alt+${shortcuts.clearContext}`,
    () => {
      runAction("clear-context");
    },
    {
      enabled: !!shortcuts.clearContext,
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  return { options: shortcuts, buttonRef, handleClose, runAction };
}
