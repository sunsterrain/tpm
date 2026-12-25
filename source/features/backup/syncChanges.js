import { tryParseJson, jsonByteLength } from "../../shared/utils/data.js";
import {
  getAppStorage,
  getLocalStorage,
} from "../../services/storage/Storage.js";
import { Toolbox } from "../plugins/Toolbox.js";
import { chatStorage } from "../../services/storage/ChatStorage.jsx";
import { examplesFolderId } from "../chat/history/chatList.js";
import { SYNC_SECTIONS } from "./dataTypes.js";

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
} = {}) => {
  const tryParseJsonResult =
    tryParseJson(localStorage.getItem("TM_useStateUpdateHistory")) || {};
  const result = {
    updateHistory: tryParseJsonResult,
    deviceInstanceID: await getAppStorage().get("INSTANCE_ID"),
  };
  const toolbox = new Toolbox();
  let number = 0;
  if (settingsEnabledMap.chats) {
    let filtered = (await chatStorage.getAllChatData())
      .filter((item) => !checkIsExampleChat(item.chatID) && item.messages)
      .map((item) => {
        toolbox.addItemID(item.id || item.chatID);
        return item;
      })
      .filter((item) => resync || !item.syncedAt);
    const length = skipChatUploads ? filtered.length : 0;
    if (skipChatUploads) {
      filtered = [];
    }
    if (skipBigChats) {
      const items = [];
      result.ignoredChatIDs = [];
      result.failedChatIDs = [];
      for (const item of filtered) {
        const chatID = item.chatID || item.id;
        try {
          if (jsonByteLength(item) > 8388608) {
            result.ignoredChatIDs.push(chatID);
          } else {
            items.push(item);
          }
        } catch (error) {
          result.failedChatIDs.push(chatID);
          console.error("Unable to serialize chat for sync", chatID, error);
        }
      }
      result.ignoredCount = result.ignoredChatIDs.length;
      filtered = items;
    }
    const list =
      tryParseJson(localStorage.getItem("TM_useDeletedChatIDs")) || [];
    result.chats = filtered;
    result.deletedChatIDs = list;
    const filtered2 = (
      tryParseJson(getLocalStorage().getItem("TM_useFolderList")) || []
    )
      .map((item) => {
        toolbox.addItemID(item.id);
        return item;
      })
      .filter((item) => item.id !== examplesFolderId)
      .filter((item) => resync || !item.syncedAt);
    const deletedFolderIDs =
      tryParseJson(getLocalStorage().getItem("TM_useDeletedFolderIDs")) || [];
    result.folders = filtered2;
    result.deletedFolderIDs = deletedFolderIDs;
    number +=
      filtered.length +
      length +
      filtered2.length +
      list.length +
      deletedFolderIDs.length;
  }
  if (settingsEnabledMap.prompts) {
    const list =
      tryParseJson(getLocalStorage().getItem("TM_useDeletedPromptIDs")) || [];
    const filtered = ((await getAppStorage().get("TM_useUserPrompts")) || [])
      .map((userPrompt) => {
        toolbox.addItemID(userPrompt.id);
        return userPrompt;
      })
      .filter((userPrompt) => resync || !userPrompt.syncedAt);
    result.userPrompts = filtered;
    result.deletedPromptIDs = list;
    number += filtered.length + list.length;
  }
  if (settingsEnabledMap.characters) {
    const list =
      tryParseJson(getLocalStorage().getItem("TM_useDeletedCharacterIDs")) ||
      [];
    const filtered = ((await getAppStorage().get("TM_useUserCharacters")) || [])
      .map((userCharacter) => {
        toolbox.addItemID(userCharacter.id);
        return userCharacter;
      })
      .filter((userCharacter) => resync || !userCharacter.syncedAt);
    result.userCharacters = filtered;
    result.deletedCharacterIDs = list;
    number += filtered.length + list.length;
  }
  if (settingsEnabledMap.plugins) {
    const list =
      tryParseJson(getLocalStorage().getItem("TM_useDeletedPluginIDs")) || [];
    const filtered = (
      (await getAppStorage().get("TM_useInstalledPlugins")) || []
    )
      .map((installedPlugin) => {
        toolbox.addItemID(installedPlugin.uuid);
        return installedPlugin;
      })
      .filter((installedPlugin) => resync || !installedPlugin.syncedAt);
    result.plugins = filtered;
    result.deletedPluginIDs = list;
    number += filtered.length + list.length;
  }
  if (settingsEnabledMap.preferences) {
    const list =
      tryParseJson(getLocalStorage().getItem("TM_useDeletedMemoryIDs")) || [];
    const storedUserMemories =
      (await getAppStorage().get("TM_useUserMemories")) || [];
    const filtered = (
      Array.isArray(storedUserMemories) ? storedUserMemories : []
    )
      .map((userMemory) => {
        toolbox.addItemID(userMemory.id);
        return userMemory;
      })
      .filter((userMemory) => resync || !userMemory.syncedAt);
    result.userMemories = filtered;
    result.deletedMemoryIDs = list;
    number += filtered.length + list.length;
  }
  result.userSettings = {};
  for (const item of SYNC_SECTIONS.filter(
    (section) => section !== "apiKeys" || !skipAPIKeys,
  )) {
    if (settingsEnabledMap[item]) {
      for (const userSettingKey of Object.keys(userSettings).filter(
        (userSettingKey) => userSettings[userSettingKey].section === item,
      )) {
        const userSetting = userSettings[userSettingKey];
        const lastSyncBySection = lastSyncBySections
          ? lastSyncBySections[item]
          : lastSyncAt;
        if (
          !lastSyncBySection ||
          new Date(tryParseJsonResult[userSettingKey]) >
            new Date(lastSyncBySection)
        ) {
          if (userSetting.localStorageKey)
            result.userSettings[userSettingKey] = tryParseJson(
              getLocalStorage().getItem(userSetting.localStorageKey),
            );
          else if (userSetting.indexDBStorageKey)
            result.userSettings[userSettingKey] = await getAppStorage().get(
              userSetting.indexDBStorageKey,
            );
          else
            throw Error(
              `Setting ${userSettingKey} does not have storage key defined.`,
            );
        }
      }
    }
  }
  result.changesCount = number;
  if (!(number !== 0 || window.__INTEGRITY_CHECKED_FOR_THIS_SESSION)) {
    window.__INTEGRITY_CHECKED_FOR_THIS_SESSION = true;
    result.integrityChecksum = toolbox.getChecksum();
  }
  return result;
};

export const collectMatchingResourceIds = async (items) => {
  const allChatIDs = await chatStorage.getAllChatIDs();
  const folders =
    tryParseJson(getLocalStorage().getItem("TM_useFolderList")) || [];
  const storedUserPrompts =
    (await getAppStorage().get("TM_useUserPrompts")) || [];
  const storedUserCharacters =
    (await getAppStorage().get("TM_useUserCharacters")) || [];
  const storedInstalledPlugins =
    (await getAppStorage().get("TM_useInstalledPlugins")) || [];
  const storedUserMemories =
    (await getAppStorage().get("TM_useUserMemories")) || [];
  const resourceGroups = [
    {
      type: "chat",
      ids: allChatIDs,
    },
    {
      type: "folder",
      ids: folders.map((folder) => folder.id),
    },
    {
      type: "prompt",
      ids: storedUserPrompts.map((userPrompt) => userPrompt.id),
    },
    {
      type: "character",
      ids: storedUserCharacters.map((userCharacter) => userCharacter.id),
    },
    {
      type: "plugin",
      ids: storedInstalledPlugins.map(
        (installedPlugin) => installedPlugin.uuid,
      ),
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
      if (items.find((prefix) => id.startsWith(prefix))) {
        matchingResourceIds.push({
          type,
          id,
        });
      }
    }
  }
  return matchingResourceIds;
};
