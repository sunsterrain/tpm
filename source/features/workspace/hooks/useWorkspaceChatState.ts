import { useRef, useState } from "react";
import type { Chat } from "../../../shared/types";
import { createShortId } from "../../../shared/utils/text.ts";
import { chatStorage } from "../../../services/storage/ChatStorage.ts";
import { temporaryChatStore } from "../../chat/history/temporaryChatStore.ts";
import { useSentFirstMessage } from "../../account/accountPreferences.ts";
import {
  useLastOpenedChatID,
  useReopenPreviousChat,
  useDeletedChatIDs,
  useAutoArchiveOldChats,
  useAutoDeleteArchivedChats,
  useChatUniqueTags,
} from "../../chat/history/chatListPreferences.ts";

/** The chats of the workspace: where they are stored, which one is open and how the list looks. */
export function useWorkspaceChatState() {
  const initialChatIdRef = useRef(createShortId());
  const chatStoreRef = useRef(chatStorage);
  const temporaryChatStoreRef = useRef(temporaryChatStore);
  const mountedChatsRef = useRef<Record<string, any>>({});
  const getChatStore = (chatID: string) =>
    temporaryChatStoreRef.current.has(chatID)
      ? temporaryChatStoreRef.current
      : chatStoreRef.current;
  const [chatID, setChatID] = useState(initialChatIdRef.current);
  const [chatTitle, setChatTitle] = useState<string | undefined>("");
  const [chats, setChats] = useState<Chat[]>([]);
  const [chatsLoaded, setChatsLoaded] = useState(false);
  const [currentTab, setCurrentTab] = useState("chat");
  const [lastOpenedChatID, setLastOpenedChatID] = useLastOpenedChatID();
  const [reopenPreviousChat] = useReopenPreviousChat(false);
  const [hasOpenedInitialChat, setHasOpenedInitialChat] = useState(false);
  const [viewArchivedChats, setViewArchivedChats] = useState(false);
  const [autoArchiveOldChats] = useAutoArchiveOldChats("");
  const [autoDeleteArchivedChats] = useAutoDeleteArchivedChats("");
  const [, setDeletedChatIDs] = useDeletedChatIDs([]);
  const [, setChatUniqeTags] = useChatUniqueTags([]);
  const [defaultEditingIndex, setDefaultEditingIndex] = useState(-1);
  const [shouldScrollToMessage, setShouldScrollToMessage] = useState<any>("");
  const [sentFirstMessage, setSentFirstMessage] = useSentFirstMessage(false);
  const [isForkingChat, setIsForkingChat] = useState(false);
  const [forkError, setForkError] = useState<any>(null);
  return {
    initialChatIdRef,
    chatStoreRef,
    temporaryChatStoreRef,
    mountedChatsRef,
    getChatStore,
    chatID,
    setChatID,
    chatTitle,
    setChatTitle,
    chats,
    setChats,
    chatsLoaded,
    setChatsLoaded,
    currentTab,
    setCurrentTab,
    lastOpenedChatID,
    setLastOpenedChatID,
    reopenPreviousChat,
    hasOpenedInitialChat,
    setHasOpenedInitialChat,
    viewArchivedChats,
    setViewArchivedChats,
    autoArchiveOldChats,
    autoDeleteArchivedChats,
    setDeletedChatIDs,
    setChatUniqeTags,
    defaultEditingIndex,
    setDefaultEditingIndex,
    shouldScrollToMessage,
    setShouldScrollToMessage,
    sentFirstMessage,
    setSentFirstMessage,
    isForkingChat,
    setIsForkingChat,
    forkError,
    setForkError,
  };
}

export type WorkspaceChatState = ReturnType<typeof useWorkspaceChatState>;
