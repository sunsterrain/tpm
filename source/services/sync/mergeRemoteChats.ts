import { roundTokenUsage } from "../../features/chat/generation/tokenUsageHelpers.ts";
import { getAppStorage } from "../storage/Storage.ts";
import { withChatLock } from "../storage/ChatStorage.ts";
import { mergeMessages } from "./mergeMessages.ts";
import { compareChatsForSync } from "./compareChatsForSync.ts";

import type { Chat } from "../../shared/types";

const logResolvedChatConflict = async (remoteChat: Chat, localChat: Chat) => {
  console.debug("Chat conflict detected and resolved", remoteChat.id);
};

/** One chat out of the local and the remote version. The version that was changed last wins, attachments are combined. */
function combineChatVersions({ remoteChat, localChat }: { remoteChat: Chat; localChat: Chat }) {
  const isLocalUnsynced = localChat.syncedAt === null;
  const newerChat = isLocalUnsynced ? localChat : remoteChat;
  const olderChat = isLocalUnsynced ? remoteChat : localChat;
  const result = {
    ...newerChat,
  };
  if (!isLocalUnsynced) {
    const { resolvedMessages } = mergeMessages({
      remoteMessages: remoteChat.messages || [],
      localMessages: localChat.messages || [],
      deletedMessageUUIDs: remoteChat.syncMetadata?.deletedMessageUUIDs || [],
      deletedResponseIDs: remoteChat.syncMetadata?.deletedResponseIDs || [],
    });
    result.messages = resolvedMessages;
  }
  const deletedAttachmentIDs = new Set([
    ...(newerChat.syncMetadata?.deletedAttachmentIDs || []),
    ...(olderChat.syncMetadata?.deletedAttachmentIDs || []),
  ]);
  if (newerChat.attachmentRegistry || olderChat.attachmentRegistry) {
    const attachmentRegistry = {
      ...olderChat.attachmentRegistry,
    };
    for (const [key, attachmentRegistryEntry] of Object.entries(
      newerChat.attachmentRegistry || {},
    )) {
      if (!attachmentRegistry[key]?.sync || attachmentRegistryEntry.sync) {
        attachmentRegistry[key] = attachmentRegistryEntry;
      }
    }
    for (const item of deletedAttachmentIDs) delete attachmentRegistry[item];
    result.attachmentRegistry = attachmentRegistry;
  }
  if (deletedAttachmentIDs.size) {
    result.syncMetadata = {
      ...newerChat.syncMetadata,
      deletedAttachmentIDs: [...deletedAttachmentIDs].slice(-100),
    };
  }
  return result;
}

/** Saves one chat that came from the server, unless the local version still has to be uploaded. */
async function mergeRemoteChat({
  remoteChat,
  chatIDsToSync,
  eventEmitterRef,
}: {
  remoteChat: Chat;
  chatIDsToSync: Set<string>;
  eventEmitterRef: { current: any };
}) {
  const chatStorageKey = "CHAT_" + remoteChat.chatID;
  if (remoteChat.deletedAt) {
    await getAppStorage().del(chatStorageKey);
    return;
  }
  if (chatIDsToSync.has(remoteChat.chatID || remoteChat.id)) return;
  const localChat = await getAppStorage().get(chatStorageKey);
  if (!localChat) {
    await getAppStorage().set(chatStorageKey, remoteChat);
    return;
  }
  const isUnsynced = localChat.syncedAt === null;
  if (isUnsynced) {
    if (localChat.folderID === undefined && remoteChat.folderID !== undefined) {
      localChat.folderID = remoteChat.folderID;
    }
    remoteChat.tokenUsage = roundTokenUsage(remoteChat.tokenUsage);
    localChat.tokenUsage = roundTokenUsage(localChat.tokenUsage);
  }
  const mergedChat = combineChatVersions({
    remoteChat,
    localChat,
  });
  const { equal } = compareChatsForSync(remoteChat, mergedChat);
  if (!equal) {
    logResolvedChatConflict(remoteChat, mergedChat).catch(console.error);
  }
  await getAppStorage().set(chatStorageKey, {
    ...mergedChat,
    syncedAt: equal ? remoteChat.syncedAt : null,
  });
  if (!isUnsynced) {
    eventEmitterRef.current?.emit("syncChatUpdated", remoteChat.id);
  }
}

/** Saves all chats that came from the server, each one while its chat is locked. */
export async function mergeRemoteChats({
  updatedChats,
  chatIDsToSync,
  eventEmitterRef,
  onChatSaved,
}: {
  updatedChats: any[];
  chatIDsToSync: Set<string>;
  eventEmitterRef: { current: any };
  onChatSaved: () => void;
}) {
  const remoteChats = updatedChats.map((updatedChat) => ({
    ...updatedChat.data,
    deletedAt: updatedChat.deletedAt,
  }));
  await Promise.all(
    remoteChats
      .map((remoteChat: Chat) =>
        withChatLock(remoteChat.chatID!, () =>
          mergeRemoteChat({ remoteChat, chatIDsToSync, eventEmitterRef }),
        ),
      )
      .map((saving) => saving.then(onChatSaved)),
  );
}
