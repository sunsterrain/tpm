import { getAppStorage, getLocalStorage } from "./Storage.ts";
import { normalizeChats } from "../../features/chat/history/chatListHelpers.ts";
import { tryParseJson } from "../../shared/utils/data.ts";
import lodash from "lodash";
import { v4 as uuidv4 } from "uuid";
import { fetchUrl } from "../../shared/utils/PublicNetworkAddressValidation.ts";

import { searchChats } from "./searchChats.ts";
import { scanAllLocalBlobs } from "./scanAllLocalBlobs.ts";

import {
  listRegistryAttachments,
  listMessageEntries,
  joinMessageTexts,
  findMatchingMessageIndex,
  matchesPattern,
} from "./chatStorageHelpers.ts";
import type {
  Agent,
  Chat,
  ContentPart,
  Message,
  MessageThread,
  ModelBranch,
  Plugin,
  PluginFunction,
} from "../../shared/types";

export const APP_VERSION = "";
const blobCache = new Map();
export const saveBlob = async ({ blob, id }: { blob: Blob; id: string }) => {
  await getAppStorage().set("BLOB_" + id, blob);
};

export const getAllBlobIDs = async () =>
  (await getAppStorage().keys())
    .filter((item) => item.startsWith("BLOB_"))
    .map((item) => item.replace("BLOB_", ""));

export const getBlob = async (localBlobID: string): Promise<Blob | null | undefined> =>
  await getAppStorage().get("BLOB_" + localBlobID);

export const getBlobObjectURL = async (localBlobID: string) => {
  if (blobCache.has(localBlobID)) return blobCache.get(localBlobID);
  const blob = await getBlob(localBlobID);
  if (!blob) return null;
  const objectUrl = URL.createObjectURL(blob);
  blobCache.set(localBlobID, objectUrl);
  return objectUrl;
};

export const getBlobAsDataURL = async (localBlobID: string) => {
  const blob = await getBlob(localBlobID);
  return blob
    ? new Promise((resolve, reject) => {
        const fileReader = new FileReader();
        fileReader.onloadend = () => resolve(fileReader.result);
        fileReader.onerror = (error) => reject(error);
        fileReader.readAsDataURL(blob);
      })
    : null;
};

export const getBlobAsFile = async (localBlobID: string, metadataName: string | undefined) => {
  const blob = await getBlob(localBlobID);
  return blob
    ? new File([blob], metadataName || `file_${localBlobID}`, {
        type: blob.type,
      })
    : null;
};

export const deleteBlob = async (localBlobID: string) => {
  blobCache.delete(localBlobID);
  await getAppStorage().del("BLOB_" + localBlobID);
};

export const createMessageBlock = ({
  block,
  source,
}: {
  block: any;
  source: { kind: string };
}) => ({
  ...block,
  id: block.id || uuidv4(),
  createdAt: new Date(),
  source,
});

function findMatchingResponse({ message, searchRegex }: { message: Message; searchRegex: RegExp }) {
  const responses = message.responses || [];
  const handleMatchesPattern = (found: ModelBranch) =>
    matchesPattern(joinMessageTexts(found?.messages || []), searchRegex);
  const matchingResponse = responses.find(
    (response: ModelBranch) => response?.id === message.primaryResponseID,
  );
  if (!(matchingResponse && handleMatchesPattern(matchingResponse)))
    return responses.find(handleMatchesPattern);
}

export const findSearchMatchInChat = (chat: Chat, searchRegex: RegExp) => {
  const messages = chat.messages || [];
  const matchingMessageIndex = findMatchingMessageIndex(messages, searchRegex);
  return matchingMessageIndex === -1
    ? null
    : {
        messageIndex: matchingMessageIndex,
        matchedResponseID: findMatchingResponse({
          message: messages[matchingMessageIndex],
          searchRegex,
        })?.id,
      };
};

const chatLocks: Record<string, any> = {};
const runWithChatLock = async (chatID: string, asyncFn: (lock: Lock | null) => void) => {
  if (!chatLocks[chatID]) {
    chatLocks[chatID] = {
      queue: [],
      isLocked: false,
    };
  }
  const chatLock = chatLocks[chatID];
  return new Promise((resolve, reject) => {
    chatLock.queue.push({
      asyncFn,
      resolve,
      reject,
    });
    runNextLockedTask(chatID);
  });
};

const runNextLockedTask = async (chatID: string) => {
  const chatLock = chatLocks[chatID];
  if (!chatLock.isLocked && chatLock.queue.length > 0) {
    const { asyncFn, resolve, reject } = chatLock.queue.shift();
    chatLock.isLocked = true;
    try {
      const result = await asyncFn();
      resolve(result);
    } catch (error) {
      reject(error);
    } finally {
      chatLock.isLocked = false;
      runNextLockedTask(chatID);
    }
  }
};

class InvalidBlobPathError extends Error {}

const getTargetAtPath = (chat: Chat, duplicateBlobPath: any[]) => {
  let value: any = chat;
  for (let index = 0; index < duplicateBlobPath.length; index++) {
    const duplicateBlobPathEntry = duplicateBlobPath[index];
    if (!value?.[duplicateBlobPathEntry])
      throw new InvalidBlobPathError(
        "Invalid blobPath, cannot find target at path:" + duplicateBlobPath.slice(0, index + 1),
      );
    value = value[duplicateBlobPathEntry];
  }
  return value;
};

export const recordBlobUploadOnChat = ({
  chat,
  localBlobID,
  blobPath,
  duplicateBlobPath,
  blobID,
  blobURL,
}: {
  chat: Chat;
  localBlobID: string;
  blobPath: any[];
  duplicateBlobPath: any[];
  blobID: string;
  blobURL: string;
}) => {
  let blobHolder;
  if (!chat || !blobPath?.length || !localBlobID || !blobURL) return false;
  try {
    blobHolder = getTargetAtPath(chat, blobPath);
  } catch (error) {
    if (error instanceof InvalidBlobPathError) {
      console.error(error.message, localBlobID, chat.chatID);
      blobHolder = null;
    } else throw error;
  }
  if (!blobHolder || !blobHolder.metadata) {
    console.error("Invalid blobPath or target has no metadata:", blobPath, chat.chatID);
    return false;
  }
  if (blobHolder.metadata.localBlobID !== localBlobID) {
    console.error(
      "Invalid blobPath or localBlobID mismatch:",
      "path:",
      blobPath,
      "expected localBlobID:",
      localBlobID,
      "found:",
      blobHolder?.metadata?.localBlobID,
    );
    return false;
  }
  const sync = {
    at: new Date(),
    blobID,
    url: blobURL,
  };
  blobHolder.metadata.localBlobID = undefined;
  blobHolder.sync = sync;
  if (Array.isArray(duplicateBlobPath) && duplicateBlobPath.length) {
    const targetAtPath = getTargetAtPath(chat, duplicateBlobPath);
    if (targetAtPath?.metadata?.localBlobID === localBlobID) {
      targetAtPath.metadata.localBlobID = undefined;
      targetAtPath.sync = sync;
    } else if (targetAtPath) {
      console.error(
        "Duplicate path localBlobID mismatch:",
        "path:",
        duplicateBlobPath,
        "expected localBlobID:",
        localBlobID,
        "found:",
        targetAtPath?.metadata?.localBlobID,
      );
    }
  }
  return true;
};

export const collectSyncedBlobs = (chat: Pick<Chat, "messages">) => {
  const messageEntries = listMessageEntries(chat);
  const syncedBlobs: any[] = [];
  listRegistryAttachments(chat).forEach(({ attachment, path }) => {
    if (attachment?.sync?.blobID) {
      syncedBlobs.push({
        blobID: attachment.sync.blobID,
        url: attachment.sync.url,
        syncedAt: attachment.sync.at,
        metadata: attachment.metadata,
        path,
      });
    }
  });
  messageEntries.forEach(({ message, path }) => {
    if (Array.isArray(message.content)) {
      message.content.forEach((item: any, index: number) => {
        if (item.sync?.blobID) {
          syncedBlobs.push({
            blobID: item.sync.blobID,
            url: item.sync.url,
            syncedAt: item.sync.at,
            metadata: item.metadata,
            path: [...path, "content", index],
            messageUUID: message.uuid,
          });
        }
      });
    }
    if (Array.isArray(message.metaBlobs)) {
      message.metaBlobs.forEach((metaBlob: ContentPart, index: number) => {
        if (metaBlob.sync?.blobID) {
          syncedBlobs.push({
            blobID: metaBlob.sync.blobID,
            url: metaBlob.sync.url,
            syncedAt: metaBlob.sync.at,
            metadata: metaBlob.metadata,
            path: [...path, "metaBlobs", index],
            messageUUID: message.uuid,
          });
        }
      });
    }
    if (Array.isArray(message.pluginResponse?.data?.cards)) {
      message.pluginResponse.data.cards.forEach((card: any, index: number) => {
        if (card.sync?.blobID) {
          syncedBlobs.push({
            blobID: card.sync.blobID,
            url: card.sync.url,
            syncedAt: card.sync.at,
            metadata: card.metadata,
            path: [...path, "pluginResponse", "data", "cards", index],
          });
        }
      });
    }
    if (Array.isArray(message.threads)) {
      message.threads.forEach((thread: MessageThread, index: number) => {
        if (Array.isArray(thread.userMessageContent)) {
          thread.userMessageContent.forEach((item, partIndex: number) => {
            if (item.sync?.blobID) {
              syncedBlobs.push({
                blobID: item.sync.blobID,
                url: item.sync.url,
                syncedAt: item.sync.at,
                metadata: item.metadata,
                path: [...path, "threads", index, "userMessageContent", partIndex],
              });
            }
          });
        }
      });
    }
  });
  return syncedBlobs;
};

const SYNC_BASE_PREFIX = "SYNC_BASE_";
const SYNC_EPOCH_REGEX = /^[A-Za-z0-9_-]{1,24}$/;
const getSyncBaseKey = (chatID: string) => SYNC_BASE_PREFIX + chatID;
export const isValidSyncEpoch = (text: string) =>
  typeof text == "string" && SYNC_EPOCH_REGEX.test(text);

const hashString = (text: string) => {
  let firstHash = 0xdeadbeef;
  let secondHash = 0x41c6ce57;
  for (let index = 0; index < text.length; index++) {
    const charCode = text.charCodeAt(index);
    firstHash = Math.imul(firstHash ^ charCode, 0x9e3779b1);
    secondHash = Math.imul(secondHash ^ charCode, 0x5f356495);
  }
  firstHash =
    Math.imul(firstHash ^ (firstHash >>> 16), 0x85ebca6b) ^
    Math.imul(secondHash ^ (secondHash >>> 13), 0xc2b2ae35);
  secondHash =
    Math.imul(secondHash ^ (secondHash >>> 16), 0x85ebca6b) ^
    Math.imul(firstHash ^ (firstHash >>> 13), 0xc2b2ae35);
  return 0x100000000 * (2097151 & secondHash) + (firstHash >>> 0);
};

const getJson = (value: Message) => JSON.stringify(value) ?? "null";
const hashValue = (value: Message) => hashString(getJson(value));
const sumLengths = (items: string[]) =>
  items.reduce((accumulator, item) => accumulator + item.length + 1, 1);

const getUuid = (entity: Message) => (typeof entity?.uuid == "string" ? entity.uuid : null);

export const MAX_CHATS_PER_DELTA_UPLOAD = 50;
export const MAX_PATCHES_PER_EPOCH = 50;
export const MAX_DELTA_UPLOADS_BEFORE_FULL = 50;
function getKeepMessages({
  messageHashes,
  baseMessageHashes,
}: {
  messageHashes: number[];
  baseMessageHashes: any[];
}) {
  const sharedLength = Math.min(messageHashes.length, baseMessageHashes.length);
  let count = 0;
  while (count < sharedLength && messageHashes[count] === baseMessageHashes[count]) count++;
  return count;
}

export const buildChatPatch = ({
  chat,
  baseRevision,
  baseMessageHashes,
  revision,
}: {
  chat: Chat;
  baseRevision: any;
  baseMessageHashes: any[];
  revision: string;
}) => {
  const messageSnapshots = chat.messages!.map(getJson);
  const messageHashes = messageSnapshots.map(hashString);
  const keepMessages = getKeepMessages({
    messageHashes,
    baseMessageHashes,
  });
  const length = JSON.stringify({
    ...chat,
    messages: [],
  }).length;
  return {
    chatSize: length + sumLengths(messageSnapshots),
    patchSize: length + sumLengths(messageSnapshots.slice(keepMessages)) + 256,
    patch: {
      baseRevision,
      revision,
      keepMessages,
      uuidsHash: hashString(JSON.stringify(chat.messages!.map(getUuid))),
      chat: {
        ...chat,
        messages: chat.messages!.slice(keepMessages),
      },
    },
    messageHashes,
  };
};

export const hashMessages = (items: any[]) => items.map(hashValue);
export const isRevisionDerivedFrom = (text: string, epoch: string) =>
  isValidSyncEpoch(epoch) &&
  typeof text == "string" &&
  text.length <= 48 &&
  text.length > epoch.length + 1 &&
  text.startsWith(epoch + ".");

export const appendRandomHexSuffix = (epoch: string) => {
  const randomHex = Array.from(crypto.getRandomValues(new Uint8Array(11)), (item) =>
    item.toString(16).padStart(2, "0"),
  ).join("");
  return `${epoch}.${randomHex}`;
};

const withNavigatorLock = async (lockName: string, asyncFn: (lock: Lock | null) => void) =>
  window.navigator.locks
    ? await window.navigator.locks.request(lockName, asyncFn)
    : await runWithChatLock(lockName, asyncFn);

export const withChatLock = (chatID: string, asyncFn: (lock: Lock | null) => void) =>
  withNavigatorLock("CHAT_" + chatID, asyncFn);

export const chatStorage = new (class {
  getAllChatIDs = async () =>
    (await getAppStorage().keys())
      .filter((item) => item.startsWith("CHAT_"))
      .map((item) => item.replace("CHAT_", ""));
  searchChats = async (text: string, options?: Parameters<typeof searchChats>[2]) =>
    searchChats(await this.getAllChatData(), text, options);
  getAllChatData = async () => {
    const allChatIDs = await this.getAllChatIDs();
    return (await getAppStorage().getMany(allChatIDs.map((item) => "CHAT_" + item))).filter(
      Boolean,
    );
  };
  getAllChats = async ({ withArchived = false }: { withArchived?: boolean } = {}) => {
    const allChatData = await this.getAllChatData();
    const visibleChats = normalizeChats(allChatData).filter(
      (chat: any) => !!withArchived || !chat.archivedAt,
    );
    return lodash.sortBy(visibleChats as any[], (chat: Chat) => -(chat.createdAt as number));
  };
  addChats = async (items: Chat[]) =>
    await Promise.all(
      items.map((item) =>
        getAppStorage().set("CHAT_" + item.id, {
          ...item,
          chatID: item.id,
        }),
      ),
    );
  getChatData = async (chatID: string): Promise<Chat | null | undefined> =>
    await getAppStorage().get("CHAT_" + chatID);
  getChatDataWithLock = async (
    chatID: string,
    readChat: (value: Chat | undefined | null) => void,
  ) => await withChatLock(chatID, async () => readChat(await this.getChatData(chatID)));
  bulkUpdateChatFields = async (updatesByChatID: ArrayLike<unknown> | Record<string, unknown>) => {
    const result: Record<string, any> = {};
    for (const [key, update] of Object.entries(updatesByChatID))
      await withChatLock(key, async () => {
        const storedChat = await getAppStorage().get("CHAT_" + key);
        if (!storedChat) return;
        const chatChanges = typeof update == "function" ? await update(storedChat) : update;
        const updatedChat = {
          ...storedChat,
          ...chatChanges,
        };
        await getAppStorage().set("CHAT_" + key, updatedChat);
        result[key] = updatedChat;
      });
    return result;
  };
  getChatTags = async () => {};
  deleteChatsByIDs = async (items: string[]) => {
    const results = await Promise.all(items.map((item) => getAppStorage().del("CHAT_" + item)));
    await this.deleteSyncBases(items).catch((error) =>
      console.error("Failed to delete the sync bases of chats", error),
    );
    return results;
  };
  getSyncBases = async (items: string[]) => {
    if (!items.length) return {};
    const storedBases = await getAppStorage().getMany(items.map(getSyncBaseKey));
    return Object.fromEntries(
      items.map((item, index: number) => [item, storedBases[index] || null]),
    );
  };
  setSyncBases = async (syncBases: ArrayLike<unknown> | Record<string, unknown>) => {
    const syncBaseEntries = Object.entries(syncBases);
    if (syncBaseEntries.length) {
      await getAppStorage().setMany(
        syncBaseEntries.map(([chatID, syncBase]) => [getSyncBaseKey(chatID), syncBase]),
      );
    }
  };
  deleteSyncBases = async (items: string[]) => {
    if (items.length) {
      await getAppStorage().delMany(items.map(getSyncBaseKey));
    }
  };
  deleteAllSyncBases = async () => {
    const syncBaseKeys = (await getAppStorage().keys()).filter((item) =>
      String(item).startsWith(SYNC_BASE_PREFIX),
    );
    if (syncBaseKeys.length) {
      await getAppStorage().delMany(syncBaseKeys);
    }
  };
  getChatsByIDs = async (items: string[]) =>
    (await getAppStorage().getMany(items.map((item) => "CHAT_" + item))).filter(Boolean);
  scanAllChats = async (visit: (chatData: Chat) => void) => {
    for (const chatID of await this.getAllChatIDs()) {
      const chatData = await this.getChatData(chatID);
      if (chatData) {
        await visit(chatData);
      }
    }
  };
  getAllAgents = async () => (await getAppStorage().get("TM_useUserCharacters")) || [];
  bulkUpdateAgents = async (updatesByID: any) => {
    const updatedAgents = (await this.getAllAgents()).map((agent: Agent) => {
      const update = updatesByID[agent.id];
      return update
        ? {
            ...agent,
            ...update,
          }
        : agent;
    });
    await getAppStorage().set("TM_useUserCharacters", updatedAgents);
  };
  scanAllAgents = async (visit: (userCharacter: any) => void) => {
    for (const userCharacter of (await getAppStorage().get("TM_useUserCharacters")) || [])
      await visit(userCharacter);
  };
  scanAllProjects = async (visit: (item: any) => void) => {
    for (const item of tryParseJson(getLocalStorage().getItem("TM_useFolderList")) || [])
      await visit(item);
  };
  scanDraftLocalBlobs = async (
    visit: (value: {
      source: string;
      chat: { id: string; chatID: string };
      localBlobID: string;
      metadata: any;
      blobLocationDescription: string;
    }) => void,
  ) => {
    const drafts = tryParseJson(getLocalStorage().getItem("TM_useDraftContent"));
    if (drafts && typeof drafts == "object") {
      for (const [chatID, draft] of Object.entries<any>(drafts)) {
        for (const attachmentFile of Array.isArray(draft?.attachmentFiles)
          ? draft.attachmentFiles
          : []) {
          if (attachmentFile.metadata?.localBlobID) {
            await visit({
              source: "blob_source_draft",
              chat: {
                id: chatID,
                chatID,
              },
              localBlobID: attachmentFile.metadata.localBlobID,
              metadata: attachmentFile.metadata,
              blobLocationDescription: `Draft ${chatID}`,
            });
          }
        }
      }
    }
  };
  getAllInstalledPlugins = async () => (await getAppStorage().get("TM_useInstalledPlugins")) || [];
  bulkUpdateInstalledPlugins = async (updatesByUUID: any) => {
    const updatedPlugins = (await this.getAllInstalledPlugins()).map((installedPlugin: Plugin) => {
      const update = updatesByUUID[installedPlugin.uuid];
      return update
        ? {
            ...installedPlugin,
            ...update,
          }
        : installedPlugin;
    });
    await getAppStorage().set("TM_useInstalledPlugins", updatedPlugins);
  };
  scanAllInstalledPlugins = async (visit: (installedPlugin: Plugin) => void) => {
    for (const installedPlugin of await this.getAllInstalledPlugins()) await visit(installedPlugin);
  };
  scanAllLocalBlobs = (visitBlob: ({ localBlobID }: { localBlobID: string }) => Promise<void>) =>
    scanAllLocalBlobs(this, visitBlob);
  cleanupZombieBlobs = async () => {
    const allBlobIDs = await getAllBlobIDs();
    const usedBlobIDs = new Set();
    await this.scanAllLocalBlobs(async ({ localBlobID }: { localBlobID: string }) => {
      usedBlobIDs.add(localBlobID);
    });
    for (const item of allBlobIDs) {
      if (!usedBlobIDs.has(item)) {
        console.debug("Deleting zombie blob:", item);
        await deleteBlob(item);
      }
    }
  };
})();

export const DEFAULT_ELEVEN_MODEL_ID = "eleven_flash_v2";
const LEGACY_ELEVEN_MODEL_IDS = {
  eleven_monolingual_v1: DEFAULT_ELEVEN_MODEL_ID,
  eleven_multilingual_v1: "eleven_multilingual_v2",
};

export function resolveElevenModelID(elevenModelID: string) {
  return elevenModelID
    ? (LEGACY_ELEVEN_MODEL_IDS[elevenModelID as keyof typeof LEGACY_ELEVEN_MODEL_IDS] ??
        elevenModelID)
    : DEFAULT_ELEVEN_MODEL_ID;
}

const fetchWithAbortTimeout = async ({
  fetchFn,
  url,
  options,
  timeout,
}: {
  fetchFn: (
    input: string,
    init: { signal: AbortSignal; method?: string; headers?: Record<string, string>; body?: string },
  ) => Promise<Response>;
  url: string;
  options: { method?: string; headers?: Record<string, string>; body?: string };
  timeout: number;
}) => {
  const abortController = new AbortController();
  const timeoutID = setTimeout(() => abortController.abort("Fetch timed out"), timeout);
  return await fetchFn(url, {
    ...options,
    signal: abortController.signal,
  })
    .then((result) => {
      clearTimeout(timeoutID);
      return result;
    })
    .catch((error) => {
      clearTimeout(timeoutID);
      throw error;
    });
};

export async function fetchWithTimeout(
  url: string,
  requestOptions: { method?: string; headers?: Record<string, string>; body?: string },
  timeout = 7000,
) {
  return await fetchWithAbortTimeout({
    fetchFn: fetch,
    url,
    options: requestOptions,
    timeout,
  });
}

export const fetchPublicUrl = ({
  url,
  options,
  timeout,
}: {
  url: string;
  options: { method?: string; headers?: Record<string, string>; body?: string };
  timeout: number;
}) =>
  fetchWithAbortTimeout({
    fetchFn: fetchUrl,
    url,
    options,
    timeout,
  });

export const IS_SELF_HOSTED_BUILD = false;
export const getPluginFunctions = (pluginFunction?: Plugin | null): PluginFunction[] => {
  if (!pluginFunction) return [];
  const hasNoImplementationType = !pluginFunction.implementationType;
  return [
    ...((pluginFunction.pluginFunctions || []).find(
      (pluginFunction: PluginFunction) => pluginFunction.id === "LEGACY_DEFAULT_FUNCTION",
    ) || hasNoImplementationType
      ? []
      : [
          {
            id: "LEGACY_DEFAULT_FUNCTION",
            name: pluginFunction.openaiSpec?.name || "Default",
            implementationType: pluginFunction.implementationType || "javascript",
            openaiSpec: pluginFunction.openaiSpec,
            code: pluginFunction.code || "",
            networkAccess: (pluginFunction as Partial<PluginFunction>).networkAccess,
            httpAction: pluginFunction.httpAction,
            mcpDetails: pluginFunction.mcpDetails,
            outputType: pluginFunction.outputType || "respond_to_ai",
          },
        ]),
    ...(pluginFunction.pluginFunctions || []),
  ];
};
