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
  recordResultCallback: callback3,
  recordResultCallback2: callback4,
  recordResultCallback3: callback5,
  callback6,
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
    async (value) => {
      initialChatIdRef.current = createShortId();
      setSentFirstMessage(true);
      await chatStoreRef.current.addChats([value]);
      await callback5();
      setViewArchivedChats(false);
      if (value.title) {
        setText(value.title);
      }
      if (!window.location.hash.startsWith("#chat=")) {
        window.location.hash = "#chat=" + value.id;
      }
      callback6();
    },
    [callback6, setText, setSentFirstMessage, callback5],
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
    (value) => {
      const shortId = createShortId();
      const characterByID = findCharacterByID?.(
        value.settings?.assignedAgentID,
      );
      handleNewChatRequested({
        clonedChat: {
          newID: shortId,
          folderID: value.id,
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
      await callback5();
      setChatID((previousChatID) => {
        if (items.includes(previousChatID)) {
          handleNewChatRequested();
        }
        return previousChatID;
      });
      scheduleSync();
    },
    [callback5, scheduleSync, setDeletedChatIDs, handleNewChatRequested],
  );
  const callback10 = useCallback(
    async (value) => {
      callback4(value, true);
    },
    [callback4],
  );
  const callback11 = useCallback(
    async (value, value3) => {
      const chatController = getChatController(value);
      const value4 = await chatController.bulkUpdateChatFields({
        [value]: value3,
      });
      if (!(chatController === chatControllersRef.current)) {
        callback3(value4);
        scheduleSync();
      }
      return value4;
    },
    [callback3, scheduleSync],
  );
  const handleSaveSharedChatCopy = useCallback(
    (value) =>
      saveSharedChatCopy(
        {
          requiresManagedProvider,
        },
        value,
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
    (value) =>
      restoreChatSnapshot(
        {
          handleSaveSharedChatCopy,
          chatID,
          handleNewChatRequested,
          setIsOpen12: setIsOpen,
          setState4,
        },
        value,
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
    callback10,
    callback11,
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
