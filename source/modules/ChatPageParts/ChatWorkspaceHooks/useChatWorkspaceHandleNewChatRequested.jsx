import { useCallback } from "react";
import { createShortId } from "../../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { collectLocalBlobAttachments, deleteBlob } from "../../ChatStorage.jsx";
import { saveSharedChatCopy } from "../ChatWorkspaceHandlers/saveSharedChatCopy.jsx";
import { forkChatAtMessage } from "../ChatWorkspaceHandlers/forkChatAtMessage.jsx";
import { restoreChatSnapshot } from "../ChatWorkspaceHandlers/restoreChatSnapshot.jsx";
import { captureException } from "@sentry/browser";
import "../../ui/MountEffectHook.jsx";
import "../ChatWorkspaceHandlers/chatWorkspaceMountEffect.jsx";
import "../ChatWorkspaceHandlers/chatWorkspaceEffect.jsx";
import "../../state/RuntimeEnvironment.jsx";
import "../../ChatPage.jsx";
import "../../Account.jsx";
import "../../LocaleCookie.jsx";
export function useChatWorkspaceHandleNewChatRequested({
  recordResultCallback: mergeUpdatedChats,
  recordResultCallback2: setChatsArchived,
  recordResultCallback3: refreshChats,
  callback6: remindBackup,
  chatControllersRef,
  chatID,
  chatStoreRef,
  findCharacterByID,
  getChatController,
  initialChatIdRef,
  requiresManagedProvider,
  scheduleSync,
  setChatID,
  setCurrentTab,
  setDefaultEdittingIndex,
  setDeletedChatIDs,
  setIsOpen12: setIsOpen,
  setLastOpenedChatID,
  setSentFirstMessage2: setSentFirstMessage,
  setState3: setState,
  setState4,
  setText,
  setViewArchivedChats,
}) {
  const handleAddChats = useCallback(async (id) => {
    initialChatIdRef.current = createShortId();
    await chatControllersRef.current.addChats([
      {
        id,
        messages: [],
        attachmentRegistry: {},
      },
    ]);
  }, []);
  const handleAddChats2 = useCallback(
    async (chat) => {
      initialChatIdRef.current = createShortId();
      setSentFirstMessage(true);
      await chatStoreRef.current.addChats([chat]);
      await refreshChats();
      setViewArchivedChats(false);
      if (chat.title) {
        setText(chat.title);
      }
      if (!window.location.hash.startsWith("#chat=")) {
        window.location.hash = "#chat=" + chat.id;
      }
      remindBackup();
    },
    [remindBackup, setText, setSentFirstMessage, refreshChats],
  );
  const updateCurrentTab = (currentTab) => {
    setCurrentTab(currentTab);
    if (currentTab === "chat")
      window.history.replaceState(
        undefined,
        undefined,
        window.location.pathname,
      );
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
          setDefaultEdittingIndex(clonedChat.messages.length - 1);
        } else {
          setDefaultEdittingIndex(-1);
        }
        setText(clonedChat.chatTitle);
        await handleAddChats2({
          ...clonedChat,
          id: current,
          createdAt: new Date(),
        });
      } else {
        setText("");
        setDefaultEdittingIndex(-1);
      }
      updateCurrentTab("chat");
      setChatID(current);
      setLastOpenedChatID(current);
      setState(character);
      window.history.replaceState(undefined, undefined, "#chat=" + current);
      setTimeout(() => {
        window.document.getElementById("chat-input-textbox")?.focus();
      }, 100);
      return current;
    },
    [handleAddChats2, setLastOpenedChatID],
  );
  const handleNewChatRequested2 = useCallback(
    (folder) => {
      const shortId = createShortId();
      const characterByID = findCharacterByID?.(
        folder.settings?.assignedAgentID,
      );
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
      setDeletedChatIDs((previousDeletedChatIDs) => [
        ...previousDeletedChatIDs,
        ...items,
      ]);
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
      const chatController = getChatController(targetChatID);
      const updatedChat = await chatController.bulkUpdateChatFields({
        [targetChatID]: fields,
      });
      if (!(chatController === chatControllersRef.current)) {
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
          setIsOpen12: setIsOpen,
          setState4,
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
          setIsOpen12: setIsOpen,
          setState4,
        },
        snapshot,
      ),
    [chatID, handleNewChatRequested, handleSaveSharedChatCopy],
  );
  const handleNewChatRequested3 = useCallback(
    async (chatID) => {
      try {
        const chatData = await chatStoreRef.current.getChatData(chatID);
        if (!chatData) return;
        const chatTitle =
          chatData.chatTitle ||
          i18n._({
            id: "q2-WzE" /* New Chat */,
          });
        const callback12Result = await handleSaveSharedChatCopy({
          ...chatData,
          chatTitle: i18n._({
            id: "Z9ZxYR" /* {duplicatedChatTitle} (Copy) */,
            values: {
              duplicatedChatTitle: chatTitle,
            },
          }),
        });
        await handleNewChatRequested({
          clonedChat: callback12Result,
        });
      } catch (error) {
        console.error("Duplicate chat error:", error);
        captureException(error, {
          extra: {
            source: "duplicate-chat-error",
            chatID,
          },
        });
        setState4(error);
        setIsOpen(true);
      }
    },
    [handleNewChatRequested, handleSaveSharedChatCopy],
  );
  return {
    callback10: archiveChats,
    callback11: updateChatFields,
    callback7: handleAddChats2,
    callback8: updateCurrentTab,
    callback9: handleDeleteChatsByIDs,
    handleNewChatRequested,
    value13: handleAddChats,
    value14: handleNewChatRequested2,
    value15: handleForkChatAtMessage,
    value16: handleRestoreChatSnapshot,
    value17: handleNewChatRequested3,
  };
}
