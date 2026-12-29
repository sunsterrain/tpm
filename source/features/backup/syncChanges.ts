import type { Agent, DateValue, Plugin, UserSettings } from "../../shared/types";
import { tryParseJson, jsonByteLength } from "../../shared/utils/data.ts";
import { getAppStorage, getLocalStorage } from "../../services/storage/Storage.ts";
import { Toolbox } from "../plugins/Toolbox.ts";
import { chatStorage } from "../../services/storage/ChatStorage.ts";
import { examplesFolderId } from "../chat/history/chatList.ts";
import { SYNC_SECTIONS } from "./dataTypes.ts";
import type { Folder, Prompt } from "../../shared/types";

/** What changed on this device since the last sync, in the shape the server takes. */
interface SyncChanges {
  updateHistory: any;
  deviceInstanceID: any;
  chats?: any[];
  deletedChatIDs?: string[];
  /** Chats that are too large to sync. */
  ignoredChatIDs?: string[];
  ignoredCount?: number;
  changesCount?: number;
  integrityChecksum?: any;
  failedChatIDs?: string[];
  folders?: any[];
  deletedFolderIDs?: string[];
  userPrompts?: any[];
  deletedPromptIDs?: string[];
  userCharacters?: any[];
  deletedCharacterIDs?: string[];
  plugins?: any[];
  deletedPluginIDs?: string[];
  userMemories?: any[];
  deletedMemoryIDs?: string[];
  userSettings?: Record<string, any>;
}

export const buildSyncChangeSet = async ({
  resync = false,
  settingsEnabledMap,
  lastSyncAt,
  lastSyncBySections,
  userSettings,
  checkIsExampleChat,
  skipAPIKeys = false,
  skipBigChats = true,
  skipChatUploads = false,
}: {
  resync?: boolean;
  settingsEnabledMap?: any;
  lastSyncAt?: DateValue | null | undefined;
  lastSyncBySections?: any;
  userSettings?: any;
  checkIsExampleChat?: (...args: any[]) => any;
  skipAPIKeys?: boolean;
  skipBigChats?: boolean;
  skipChatUploads?: boolean;
} = {}) => {
  const parsedJson = tryParseJson(localStorage.getItem("TM_useStateUpdateHistory")) || {};
  const result: SyncChanges = {
    updateHistory: parsedJson,
    deviceInstanceID: await getAppStorage().get("INSTANCE_ID"),
  };
  const toolbox = new Toolbox();
  let changeCount = 0;
  if (settingsEnabledMap.chats) {
    let changedChats = (await chatStorage.getAllChatData())
      .filter((item) => !checkIsExampleChat!(item.chatID) && item.messages)
      .map((item) => {
        toolbox.addItemID(item.id || item.chatID);
        return item;
      })
      .filter((item) => resync || !item.syncedAt);
    const length = skipChatUploads ? changedChats.length : 0;
    if (skipChatUploads) {
      changedChats = [];
    }
    if (skipBigChats) {
      const items = [];
      result.ignoredChatIDs = [];
      result.failedChatIDs = [];
      for (const item of changedChats) {
        const chatID = item.chatID || item.id;
        try {
          if (jsonByteLength(item) > 8388608) {
            result.ignoredChatIDs!.push(chatID);
          } else {
            items.push(item);
          }
        } catch (error) {
          result.failedChatIDs!.push(chatID);
          console.error("Unable to serialize chat for sync", chatID, error);
        }
      }
      result.ignoredCount = result.ignoredChatIDs!.length;
      changedChats = items;
    }
    const deletedChatIDs = tryParseJson(localStorage.getItem("TM_useDeletedChatIDs")) || [];
    result.chats = changedChats;
    result.deletedChatIDs = deletedChatIDs;
    const foldersToSync = (tryParseJson(getLocalStorage().getItem("TM_useFolderList")) || [])
      .map((item: any) => {
        toolbox.addItemID(item.id);
        return item;
      })
      .filter((item: any) => item.id !== examplesFolderId)
      .filter((item: any) => resync || !item.syncedAt);
    const deletedFolderIDs =
      tryParseJson(getLocalStorage().getItem("TM_useDeletedFolderIDs")) || [];
    result.folders = foldersToSync;
    result.deletedFolderIDs = deletedFolderIDs;
    changeCount +=
      changedChats.length +
      length +
      foldersToSync.length +
      deletedChatIDs.length +
      deletedFolderIDs.length;
  }
  if (settingsEnabledMap.prompts) {
    const deletedPromptIDs =
      tryParseJson(getLocalStorage().getItem("TM_useDeletedPromptIDs")) || [];
    const changedPrompts = ((await getAppStorage().get("TM_useUserPrompts")) || [])
      .map((userPrompt: Prompt) => {
        toolbox.addItemID(userPrompt.id);
        return userPrompt;
      })
      .filter((userPrompt: Prompt) => resync || !userPrompt.syncedAt);
    result.userPrompts = changedPrompts;
    result.deletedPromptIDs = deletedPromptIDs;
    changeCount += changedPrompts.length + deletedPromptIDs.length;
  }
  if (settingsEnabledMap.characters) {
    const deletedCharacterIDs =
      tryParseJson(getLocalStorage().getItem("TM_useDeletedCharacterIDs")) || [];
    const changedCharacters = ((await getAppStorage().get("TM_useUserCharacters")) || [])
      .map((userCharacter: Agent) => {
        toolbox.addItemID(userCharacter.id);
        return userCharacter;
      })
      .filter((userCharacter: Agent) => resync || !userCharacter.syncedAt);
    result.userCharacters = changedCharacters;
    result.deletedCharacterIDs = deletedCharacterIDs;
    changeCount += changedCharacters.length + deletedCharacterIDs.length;
  }
  if (settingsEnabledMap.plugins) {
    const deletedPluginIDs =
      tryParseJson(getLocalStorage().getItem("TM_useDeletedPluginIDs")) || [];
    const changedPlugins = ((await getAppStorage().get("TM_useInstalledPlugins")) || [])
      .map((installedPlugin: Plugin) => {
        toolbox.addItemID(installedPlugin.uuid);
        return installedPlugin;
      })
      .filter((installedPlugin: Plugin) => resync || !installedPlugin.syncedAt);
    result.plugins = changedPlugins;
    result.deletedPluginIDs = deletedPluginIDs;
    changeCount += changedPlugins.length + deletedPluginIDs.length;
  }
  if (settingsEnabledMap.preferences) {
    const deletedMemoryIDs =
      tryParseJson(getLocalStorage().getItem("TM_useDeletedMemoryIDs")) || [];
    const storedUserMemories = (await getAppStorage().get("TM_useUserMemories")) || [];
    const changedMemories = (Array.isArray(storedUserMemories) ? storedUserMemories : [])
      .map((userMemory) => {
        toolbox.addItemID(userMemory.id);
        return userMemory;
      })
      .filter((userMemory) => resync || !userMemory.syncedAt);
    result.userMemories = changedMemories;
    result.deletedMemoryIDs = deletedMemoryIDs;
    changeCount += changedMemories.length + deletedMemoryIDs.length;
  }
  result.userSettings = {};
  for (const item of SYNC_SECTIONS.filter((section) => section !== "apiKeys" || !skipAPIKeys)) {
    if (settingsEnabledMap[item]) {
      for (const userSettingKey of Object.keys(userSettings!).filter(
        (userSettingKey) => userSettings![userSettingKey].section === item,
      )) {
        const userSetting = userSettings![userSettingKey];
        const lastSyncBySection = lastSyncBySections ? lastSyncBySections[item] : lastSyncAt;
        if (
          !lastSyncBySection ||
          new Date(parsedJson[userSettingKey]) > new Date(lastSyncBySection)
        ) {
          if (userSetting.localStorageKey)
            result.userSettings![userSettingKey] = tryParseJson(
              getLocalStorage().getItem(userSetting.localStorageKey),
            );
          else if (userSetting.indexDBStorageKey)
            result.userSettings![userSettingKey] = await getAppStorage().get(
              userSetting.indexDBStorageKey,
            );
          else throw Error(`Setting ${userSettingKey} does not have storage key defined.`);
        }
      }
    }
  }
  result.changesCount = changeCount;
  if (!(changeCount !== 0 || window.__INTEGRITY_CHECKED_FOR_THIS_SESSION)) {
    window.__INTEGRITY_CHECKED_FOR_THIS_SESSION = true;
    result.integrityChecksum = toolbox.getChecksum();
  }
  return result;
};

export const collectMatchingResourceIds = async (items: string[]) => {
  const allChatIDs = await chatStorage.getAllChatIDs();
  const folders = tryParseJson(getLocalStorage().getItem("TM_useFolderList")) || [];
  const storedUserPrompts = (await getAppStorage().get("TM_useUserPrompts")) || [];
  const storedUserCharacters = (await getAppStorage().get("TM_useUserCharacters")) || [];
  const storedInstalledPlugins = (await getAppStorage().get("TM_useInstalledPlugins")) || [];
  const storedUserMemories = (await getAppStorage().get("TM_useUserMemories")) || [];
  const resourceGroups = [
    {
      type: "chat",
      ids: allChatIDs,
    },
    {
      type: "folder",
      ids: folders.map((folder: Folder) => folder.id),
    },
    {
      type: "prompt",
      ids: storedUserPrompts.map((userPrompt: Prompt) => userPrompt.id),
    },
    {
      type: "character",
      ids: storedUserCharacters.map((userCharacter: Agent) => userCharacter.id),
    },
    {
      type: "plugin",
      ids: storedInstalledPlugins.map((installedPlugin: Plugin) => installedPlugin.uuid),
    },
    {
      type: "memory",
      ids: (Array.isArray(storedUserMemories) ? storedUserMemories : []).map(
        (userMemory) => userMemory.id,
      ),
    },
  ];
  const matchingResourceIds = [];
  for (const { type, ids } of resourceGroups) {
    for (const id of ids) {
      if (items.find((prefix: string) => id.startsWith(prefix))) {
        matchingResourceIds.push({
          type,
          id,
        });
      }
    }
  }
  return matchingResourceIds;
};
