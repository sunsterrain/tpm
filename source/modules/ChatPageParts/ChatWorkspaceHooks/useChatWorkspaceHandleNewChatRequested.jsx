import * as React from "react";
import { createShortId, verifyLicenseToken } from "../../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { collectLocalBlobAttachments, deleteBlob } from "../../ChatStorage.jsx";
import { chatWorkspaceCallback } from "../ChatWorkspaceHandlers/chatWorkspaceCallback.jsx";
import { chatWorkspaceCallback2 } from "../ChatWorkspaceHandlers/chatWorkspaceCallback2.jsx";
import { chatWorkspaceCallback3 } from "../ChatWorkspaceHandlers/chatWorkspaceCallback3.jsx";
import { captureException } from "@sentry/browser";
import { MountEffectHook } from "../../ui/MountEffectHook.jsx";
import { chatWorkspaceMountEffect } from "../ChatWorkspaceHandlers/chatWorkspaceMountEffect.jsx";
import { chatWorkspaceEffect } from "../ChatWorkspaceHandlers/chatWorkspaceEffect.jsx";
import { isOwnAppUrl } from "../../state/RuntimeEnvironment.jsx";
import {
  getOrAssignAbVariant,
  AB_LANDING_CTA_KEY,
  LocalizationApi,
} from "../../ChatPage.jsx";
import { trackVercelEvent } from "../../Account.jsx";
import {
  resolveStoredLocale,
  detectBrowserLocale,
  syncSiteLocaleCookie,
} from "../../LocaleCookie.jsx";
export function useChatWorkspaceHandleNewChatRequested({
  callback3,
  callback4,
  callback5,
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
  setIsOpen12,
  setLastOpenedChatID,
  setSentFirstMessage2,
  setState3,
  setState4,
  setText,
  setViewArchivedChats,
}) {
  let value13 = React.useCallback(async (value) => {
    initialChatIdRef.current = createShortId();
    await chatControllersRef.current.addChats([
      {
        id: value,
        messages: [],
        attachmentRegistry: {},
      },
    ]);
  }, []);
  let callback7 = React.useCallback(
    async (value) => {
      initialChatIdRef.current = createShortId();
      setSentFirstMessage2(true);
      await chatStoreRef.current.addChats([value]);
      await callback5();
      setViewArchivedChats(false);
      value.title && setText(value.title);
      window.location.hash.startsWith("#chat=") ||
        (window.location.hash = "#chat=" + value.id);
      callback6();
    },
    [callback6, setText, setSentFirstMessage2, callback5],
  );
  let callback8 = (currentTab2) => {
    setCurrentTab(currentTab2);
    if (currentTab2 === "chat")
      window.history.replaceState(
        undefined,
        undefined,
        window.location.pathname,
      );
    else {
      window.history.replaceState(undefined, undefined, "#" + currentTab2);
      setViewArchivedChats(false);
    }
  };
  let handleNewChatRequested = React.useCallback(
    async ({ clonedChat, defaultEditting, character: character2 } = {}) => {
      let current = initialChatIdRef.current;
      if (clonedChat) {
        if (clonedChat.newID) {
          current = clonedChat.newID;
          delete clonedChat.newID;
        } else current = createShortId();
        defaultEditting
          ? setDefaultEdittingIndex(clonedChat.messages.length - 1)
          : setDefaultEdittingIndex(-1);
        setText(clonedChat.chatTitle);
        await callback7({
          ...clonedChat,
          id: current,
          createdAt: new Date(),
        });
      } else {
        setText("");
        setDefaultEdittingIndex(-1);
      }
      callback8("chat");
      setChatID(current);
      setLastOpenedChatID(current);
      setState3(character2);
      window.history.replaceState(undefined, undefined, "#chat=" + current);
      setTimeout(() => {
        window.document.getElementById("chat-input-textbox")?.focus();
      }, 100);
      return current;
    },
    [callback7, setLastOpenedChatID],
  );
  let value14 = React.useCallback(
    (value) => {
      let shortId = createShortId(),
        characterByID = findCharacterByID?.(value.settings?.assignedAgentID);
      handleNewChatRequested({
        clonedChat: {
          newID: shortId,
          folderID: value.id,
          messages: [],
          preview: i18n._({
            id: "hIQkLb",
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
  let callback9 = React.useCallback(
    async (items) => {
      await chatStoreRef.current.getChatsByIDs(items).then((result) => {
        result.forEach((item) => {
          collectLocalBlobAttachments(item).forEach((item2) =>
            deleteBlob(item2.localBlobID),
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
        items.includes(previousChatID) && handleNewChatRequested();
        return previousChatID;
      });
      scheduleSync();
    },
    [callback5, scheduleSync, setDeletedChatIDs, handleNewChatRequested],
  );
  let callback10 = React.useCallback(
    async (value) => {
      callback4(value, true);
    },
    [callback4],
  );
  let callback11 = React.useCallback(
    async (value, value3) => {
      let chatController = getChatController(value),
        value4 = await chatController.bulkUpdateChatFields({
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
  let callback12 = React.useCallback(
    (value) =>
      chatWorkspaceCallback(
        {
          requiresManagedProvider,
        },
        value,
      ),
    [requiresManagedProvider],
  );
  let value15 = React.useCallback(
    (...args) =>
      chatWorkspaceCallback2(
        {
          callback12,
          chatID,
          chatStoreRef,
          handleNewChatRequested,
          setIsOpen12,
          setState4,
        },
        ...args,
      ),
    [chatID, handleNewChatRequested, callback12],
  );
  let value16 = React.useCallback(
    (value) =>
      chatWorkspaceCallback3(
        {
          callback12,
          chatID,
          handleNewChatRequested,
          setIsOpen12,
          setState4,
        },
        value,
      ),
    [chatID, handleNewChatRequested, callback12],
  );
  let value17 = React.useCallback(
    async (value) => {
      try {
        let value3 = await chatStoreRef.current.getChatData(value);
        if (!value3) return;
        let chatTitle =
            value3.chatTitle ||
            i18n._({
              id: "q2-WzE",
            }),
          callback12Result = await callback12({
            ...value3,
            chatTitle: i18n._({
              id: "Z9ZxYR",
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
            chatID: value,
          },
        });
        setState4(error);
        setIsOpen12(true);
      }
    },
    [handleNewChatRequested, callback12],
  );
  return {
    callback10,
    callback11,
    callback7,
    callback8,
    callback9,
    handleNewChatRequested,
    value13,
    value14,
    value15,
    value16,
    value17,
  };
}
