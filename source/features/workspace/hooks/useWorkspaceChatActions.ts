import type { I18n } from "@lingui/core";
import type { Agent, Chat } from "../../../shared/types";
import { useCallback } from "react";
import { createShortId } from "../../../shared/utils/text.ts";
import { i18n } from "@lingui/core";
import { collectLocalBlobAttachments } from "../../../services/storage/chatStorageHelpers.ts";
import { deleteBlob } from "../../../services/storage/ChatStorage.ts";
import { saveSharedChatCopy } from "../actions/saveSharedChatCopy.ts";
import { forkChatAtMessage } from "../actions/forkChatAtMessage.ts";
import { restoreChatSnapshot } from "../actions/restoreChatSnapshot.ts";
import { captureException } from "@sentry/browser";

/** The same chat with "(Copy)" after its title. */
const withCopyTitle = (chatData: any, i18n: I18n) => ({
  ...chatData,
  chatTitle: i18n._({
    id: "Z9ZxYR" /* {duplicatedChatTitle} (Copy) */,
    values: {
      duplicatedChatTitle: chatData.chatTitle || i18n._({ id: "q2-WzE" /* New Chat */ }),
    },
  }),
});

export function useWorkspaceChatActions({
  mergeUpdatedChats,
  setChatsArchived,
  refreshChats,
  remindBackup,
  temporaryChatStoreRef,
  chatID,
  chatStoreRef,
  findCharacterByID,
  getChatStore,
  initialChatIdRef,
  requiresManagedProvider,
  scheduleSync,
  setChatID,
  setCurrentTab,
  setDefaultEditingIndex,
  setDeletedChatIDs,
  setIsForkingChat,
  setLastOpenedChatID,
  setSentFirstMessage,
  setCharacterFromLink,
  setForkError,
  setChatTitle,
  setViewArchivedChats,
}: {
  mergeUpdatedChats: any;
  setChatsArchived: (chatIDs: string[], archived: boolean) => any;
  refreshChats: (...args: any[]) => any;
  remindBackup: any;
  temporaryChatStoreRef: { current: any };
  chatID: string;
  chatStoreRef: { current: any };
  findCharacterByID: any;
  getChatStore: (...args: any[]) => any;
  initialChatIdRef: { current: any };
  requiresManagedProvider: any;
  scheduleSync: (...args: any[]) => any;
  setChatID: (value: any) => void;
  setCurrentTab: (value: any) => void;
  setDefaultEditingIndex: (value: any) => void;
  setDeletedChatIDs: (value: any) => void;
  setIsForkingChat: (value: any) => void;
  setLastOpenedChatID: (value: any) => void;
  setSentFirstMessage: (value: any) => void;
  setCharacterFromLink: (value: any) => void;
  setForkError: (value: any) => void;
  setChatTitle: (value: any) => void;
  setViewArchivedChats: (value: any) => void;
}) {
  const handleAddChats = useCallback(async (id: string) => {
    initialChatIdRef.current = createShortId();
    await temporaryChatStoreRef.current.addChats([
      {
        id,
        messages: [],
        attachmentRegistry: {},
      },
    ]);
  }, []);
  const addExistingChat = useCallback(
    async (chat: any) => {
      initialChatIdRef.current = createShortId();
      setSentFirstMessage(true);
      await chatStoreRef.current.addChats([chat]);
      await refreshChats();
      setViewArchivedChats(false);
      if (chat.title) {
        setChatTitle(chat.title);
      }
      if (!window.location.hash.startsWith("#chat=")) {
        window.location.hash = "#chat=" + chat.id;
      }
      remindBackup();
    },
    [remindBackup, setChatTitle, setSentFirstMessage, refreshChats],
  );
  const updateCurrentTab = (currentTab: string) => {
    setCurrentTab(currentTab);
    if (currentTab === "chat")
      window.history.replaceState(undefined, undefined as any, window.location.pathname);
    else {
      window.history.replaceState(undefined, undefined as any, "#" + currentTab);
      setViewArchivedChats(false);
    }
  };
  const handleNewChatRequested = useCallback(
    async ({
      clonedChat,
      defaultEditting,
      character,
    }: { clonedChat?: any; defaultEditting?: any; character?: Agent } = {}) => {
      let chatID = initialChatIdRef.current;
      if (clonedChat) {
        if (clonedChat.newID) {
          chatID = clonedChat.newID;
          delete clonedChat.newID;
        } else chatID = createShortId();
        if (defaultEditting) {
          setDefaultEditingIndex(clonedChat.messages.length - 1);
        } else {
          setDefaultEditingIndex(-1);
        }
        setChatTitle(clonedChat.chatTitle);
        await addExistingChat({
          ...clonedChat,
          id: chatID,
          createdAt: new Date(),
        });
      } else {
        setChatTitle("");
        setDefaultEditingIndex(-1);
      }
      updateCurrentTab("chat");
      setChatID(chatID);
      setLastOpenedChatID(chatID);
      setCharacterFromLink(character);
      window.history.replaceState(undefined, undefined as any, "#chat=" + chatID);
      setTimeout(() => {
        window.document.getElementById("chat-input-textbox")?.focus();
      }, 100);
      return chatID;
    },
    [addExistingChat, setLastOpenedChatID],
  );
  const startChatInFolder = useCallback(
    (folder: any) => {
      const shortId = createShortId();
      const characterByID = findCharacterByID?.(folder.settings?.assignedAgentID);
      handleNewChatRequested({
        clonedChat: {
          newID: shortId,
          folderID: folder.id,
          messages: [],
          preview: i18n._({
            id: "hIQkLb" /* New chat */,
          }),
          createdAt: new Date(),
          updatedAt: new Date(),
          syncedAt: null,
          ...(characterByID
            ? {
                character: {
                  id: characterByID.id,
                  title: characterByID.title,
                  avatarURL: characterByID.avatarURL,
                },
              }
            : {}),
        },
      });
    },
    [handleNewChatRequested, findCharacterByID],
  );
  const handleDeleteChatsByIDs = useCallback(
    async (items: any) => {
      await chatStoreRef.current.getChatsByIDs(items).then((result: any) => {
        result.forEach((item: any) => {
          collectLocalBlobAttachments(item).forEach((localBlobAttachment) =>
            deleteBlob(localBlobAttachment.localBlobID),
          );
        });
      });
      await chatStoreRef.current.deleteChatsByIDs(items);
      setDeletedChatIDs((previousDeletedChatIDs: any) => [...previousDeletedChatIDs, ...items]);
      await refreshChats();
      setChatID((previousChatID: any) => {
        if (items.includes(previousChatID)) {
          handleNewChatRequested();
        }
        return previousChatID;
      });
      scheduleSync();
    },
    [refreshChats, scheduleSync, setDeletedChatIDs, handleNewChatRequested],
  );
  const archiveChats = useCallback(
    async (chatIDs: string[]) => {
      setChatsArchived(chatIDs, true);
    },
    [setChatsArchived],
  );
  const updateChatFields = useCallback(
    async (targetChatID: string, fields: any) => {
      const chatController = getChatStore(targetChatID);
      const updatedChat = await chatController.bulkUpdateChatFields({
        [targetChatID]: fields,
      });
      if (!(chatController === temporaryChatStoreRef.current)) {
        mergeUpdatedChats(updatedChat);
        scheduleSync();
      }
      return updatedChat;
    },
    [mergeUpdatedChats, scheduleSync],
  );
  const handleSaveSharedChatCopy = useCallback(
    (sharedChat: any) =>
      saveSharedChatCopy(
        {
          requiresManagedProvider,
        },
        sharedChat,
      ),
    [requiresManagedProvider],
  );
  const handleForkChatAtMessage = useCallback(
    (...args: any[]) =>
      forkChatAtMessage(
        {
          handleSaveSharedChatCopy,
          chatID,
          chatStoreRef,
          handleNewChatRequested,
          setIsForkingChat,
          setForkError,
        },
        ...(args as [any]),
      ),
    [chatID, handleNewChatRequested, handleSaveSharedChatCopy],
  );
  const handleRestoreChatSnapshot = useCallback(
    (snapshot: any) =>
      restoreChatSnapshot(
        {
          handleSaveSharedChatCopy,
          chatID,
          handleNewChatRequested,
          setIsForkingChat,
          setForkError,
        },
        snapshot,
      ),
    [chatID, handleNewChatRequested, handleSaveSharedChatCopy],
  );
  const duplicateChat = useCallback(
    async (chatID: string) => {
      try {
        const chatData = await chatStoreRef.current.getChatData(chatID);
        if (!chatData) return;
        const savedCopy = await handleSaveSharedChatCopy(withCopyTitle(chatData, i18n));
        await handleNewChatRequested({
          clonedChat: savedCopy,
        });
      } catch (error) {
        console.error("Duplicate chat error:", error);
        captureException(error, {
          extra: {
            source: "duplicate-chat-error",
            chatID,
          },
        });
        setForkError(error);
        setIsForkingChat(true);
      }
    },
    [handleNewChatRequested, handleSaveSharedChatCopy],
  );
  return {
    archiveChats,
    updateChatFields,
    addExistingChat,
    updateCurrentTab,
    handleDeleteChatsByIDs,
    handleNewChatRequested,
    handleAddChats,
    startChatInFolder,
    handleForkChatAtMessage,
    handleRestoreChatSnapshot,
    duplicateChat,
  };
}
