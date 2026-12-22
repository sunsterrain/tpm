import {
  tryParseJson,
  jsonByteLength,
  examplesFolderId,
  e3,
} from "../ChatUtilities.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import { Toolbox } from "../Toolbox.jsx";
import { getAppStorage, getLocalStorage } from "../Storage.jsx";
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
      for (const item of ((result.ignoredChatIDs = []),
      (result.failedChatIDs = []),
      filtered)) {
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
      .map((useUserPrompt) => {
        toolbox.addItemID(useUserPrompt.id);
        return useUserPrompt;
      })
      .filter((useUserPrompt) => resync || !useUserPrompt.syncedAt);
    result.userPrompts = filtered;
    result.deletedPromptIDs = list;
    number += filtered.length + list.length;
  }
  if (settingsEnabledMap.characters) {
    const list =
      tryParseJson(getLocalStorage().getItem("TM_useDeletedCharacterIDs")) ||
      [];
    const filtered = ((await getAppStorage().get("TM_useUserCharacters")) || [])
      .map((useUserCharacter) => {
        toolbox.addItemID(useUserCharacter.id);
        return useUserCharacter;
      })
      .filter((useUserCharacter) => resync || !useUserCharacter.syncedAt);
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
      .map((useInstalledPlugin) => {
        toolbox.addItemID(useInstalledPlugin.uuid);
        return useInstalledPlugin;
      })
      .filter((useInstalledPlugin) => resync || !useInstalledPlugin.syncedAt);
    result.plugins = filtered;
    result.deletedPluginIDs = list;
    number += filtered.length + list.length;
  }
  if (settingsEnabledMap.preferences) {
    const list =
      tryParseJson(getLocalStorage().getItem("TM_useDeletedMemoryIDs")) || [];
    const useUserMemories =
      (await getAppStorage().get("TM_useUserMemories")) || [];
    const filtered = (Array.isArray(useUserMemories) ? useUserMemories : [])
      .map((useUserMemory) => {
        toolbox.addItemID(useUserMemory.id);
        return useUserMemory;
      })
      .filter((useUserMemory) => resync || !useUserMemory.syncedAt);
    result.userMemories = filtered;
    result.deletedMemoryIDs = list;
    number += filtered.length + list.length;
  }
  for (const item of ((result.userSettings = {}),
  e3.filter((item2) => item2 !== "apiKeys" || !skipAPIKeys))) {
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
