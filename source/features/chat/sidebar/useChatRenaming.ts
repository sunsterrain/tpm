import { useEffect, useRef, useState } from "react";
import { i18n } from "@lingui/core";
import type { Chat } from "../../../shared/types";

/** Editing the title of a chat in place, in the sidebar. */
export function useChatRenaming(chat: Chat, onEditName: (id: string, title: string) => void) {
  const [isRenaming, setIsRenaming] = useState(false);
  const [chatTitle, setChatTitle] = useState<string>(chat.title || i18n._("New Chat"));
  const titleInputRef = useRef<HTMLTextAreaElement>(null!);
  useEffect(() => {
    setChatTitle(chat.title || i18n._("New Chat"));
  }, [chat.title]);
  const startRenaming = () => {
    setIsRenaming(true);
    setTimeout(() => {
      titleInputRef.current.focus();
      titleInputRef.current.setSelectionRange(chatTitle?.length || 0, chatTitle?.length || 0);
    }, 100);
  };
  const cancelRename = () => {
    setIsRenaming(false);
    setChatTitle(chat.title as string);
  };
  const saveTitle = () => {
    if (chatTitle) {
      setIsRenaming(false);
      onEditName(chat.id, chatTitle);
    }
  };
  return {
    isRenaming,
    titleInputRef,
    chatTitle,
    setChatTitle,
    startRenaming,
    cancelRename,
    saveTitle,
  };
}

export type ChatRenaming = ReturnType<typeof useChatRenaming>;
