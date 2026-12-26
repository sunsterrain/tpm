import { useCallback } from "react";
import { createShortId } from "../../../shared/utils/text.js";
import { i18n } from "@lingui/core";
import { collectLocalBlobAttachments } from "../../../services/storage/chatStorageHelpers.js";
import { deleteBlob } from "../../../services/storage/ChatStorage.js";
import { saveSharedChatCopy } from "../actions/saveSharedChatCopy.js";
import { forkChatAtMessage } from "../actions/forkChatAtMessage.js";
import { restoreChatSnapshot } from "../actions/restoreChatSnapshot.js";
import { captureException } from "@sentry/browser";

export function useChatWorkspaceHandleNewChatRequested({
  recordResultCallback: mergeUpdatedChats,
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
}) {
  const handleAddChats = useCallback(async (id) => {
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
    async (chat) => {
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
  const updateCurrentTab = (currentTab) => {
    setCurrentTab(currentTab);
    if (currentTab === "chat")
      window.history.replaceState(undefined, undefined, window.location.pathname);
    else {
      window.history.replaceState(undefined, undefined, "#" + currentTab);
      setViewArchivedChats(false);
    }
  };
  const handleNewChatRequested = useCallback(
    async ({ clonedChat, defaultEditting, character } = {}) => {
      let current = initialChatIdRef.current;
      if (clonedChat) {
        if (clonedChat.newID) {
          current = clonedChat.newID;
          delete clonedChat.newID;
        } else current = createShortId();
        if (defaultEditting) {
          setDefaultEditingIndex(clonedChat.messages.length - 1);
        } else {
          setDefaultEditingIndex(-1);
        }
        setChatTitle(clonedChat.chatTitle);
        await addExistingChat({
          ...clonedChat,
          id: current,
          createdAt: new Date(),
        });
      } else {
        setChatTitle("");
        setDefaultEditingIndex(-1);
      }
      updateCurrentTab("chat");
      setChatID(current);
      setLastOpenedChatID(current);
      setCharacterFromLink(character);
      window.history.replaceState(undefined, undefined, "#chat=" + current);
      setTimeout(() => {
        window.document.getElementById("chat-input-textbox")?.focus();
      }, 100);
      return current;
    },
    [addExistingChat, setLastOpenedChatID],
  );
  const startChatInFolder = useCallback(
    (folder) => {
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
    async (items) => {
      await chatStoreRef.current.getChatsByIDs(items).then((result) => {
        result.forEach((item) => {
          collectLocalBlobAttachments(item).forEach((localBlobAttachment) =>
            deleteBlob(localBlobAttachment.localBlobID),
          );
        });
      });
      await chatStoreRef.current.deleteChatsByIDs(items);
      setDeletedChatIDs((previousDeletedChatIDs) => [...previousDeletedChatIDs, ...items]);
      await refreshChats();
      setChatID((previousChatID) => {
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
    async (chatIDs) => {
      setChatsArchived(chatIDs, true);
    },
    [setChatsArchived],
  );
  const updateChatFields = useCallback(
    async (targetChatID, fields) => {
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
    (sharedChat) =>
      saveSharedChatCopy(
        {
          requiresManagedProvider,
        },
        sharedChat,
      ),
    [requiresManagedProvider],
  );
  const handleForkChatAtMessage = useCallback(
    (...args) =>
      forkChatAtMessage(
        {
          handleSaveSharedChatCopy,
          chatID,
          chatStoreRef,
          handleNewChatRequested,
          setIsForkingChat,
          setForkError,
        },
        ...args,
      ),
    [chatID, handleNewChatRequested, handleSaveSharedChatCopy],
  );
  const handleRestoreChatSnapshot = useCallback(
    (snapshot) =>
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
    async (chatID) => {
      try {
        const chatData = await chatStoreRef.current.getChatData(chatID);
        if (!chatData) return;
        const chatTitle =
          chatData.chatTitle ||
          i18n._({
            id: "q2-WzE" /* New Chat */,
          });
        const savedCopy = await handleSaveSharedChatCopy({
          ...chatData,
          chatTitle: i18n._({
            id: "Z9ZxYR" /* {duplicatedChatTitle} (Copy) */,
            values: {
              duplicatedChatTitle: chatTitle,
            },
          }),
        });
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
