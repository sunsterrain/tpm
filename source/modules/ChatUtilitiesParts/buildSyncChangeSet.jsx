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
  let tryParseJsonResult =
      tryParseJson(localStorage.getItem("TM_useStateUpdateHistory")) || {},
    result = {
      updateHistory: tryParseJsonResult,
      deviceInstanceID: await getAppStorage().get("INSTANCE_ID"),
    },
    toolbox = new Toolbox(),
    number = 0;
  if (settingsEnabledMap.chats) {
    let filtered = (await chatStorage.getAllChatData())
        .filter((item) => !checkIsExampleChat(item.chatID) && item.messages)
        .map((item) => {
          toolbox.addItemID(item.id || item.chatID);
          return item;
        })
        .filter((item) => resync || !item.syncedAt),
      length = skipChatUploads ? filtered.length : 0;
    skipChatUploads && (filtered = []);
    if (skipBigChats) {
      let items = [];
      for (let item of ((result.ignoredChatIDs = []),
      (result.failedChatIDs = []),
      filtered)) {
        let chatID = item.chatID || item.id;
        try {
          jsonByteLength(item) > 8388608
            ? result.ignoredChatIDs.push(chatID)
            : items.push(item);
        } catch (error) {
          result.failedChatIDs.push(chatID);
          console.error("Unable to serialize chat for sync", chatID, error);
        }
      }
      result.ignoredCount = result.ignoredChatIDs.length;
      filtered = items;
    }
    let list = tryParseJson(localStorage.getItem("TM_useDeletedChatIDs")) || [];
    result.chats = filtered;
    result.deletedChatIDs = list;
    let filtered2 = (
        tryParseJson(getLocalStorage().getItem("TM_useFolderList")) || []
      )
        .map((item) => {
          toolbox.addItemID(item.id);
          return item;
        })
        .filter((item) => item.id !== examplesFolderId)
        .filter((item) => resync || !item.syncedAt),
      list2 =
        tryParseJson(getLocalStorage().getItem("TM_useDeletedFolderIDs")) || [];
    result.folders = filtered2;
    result.deletedFolderIDs = list2;
    number +=
      filtered.length + length + filtered2.length + list.length + list2.length;
  }
  if (settingsEnabledMap.prompts) {
    let list =
        tryParseJson(getLocalStorage().getItem("TM_useDeletedPromptIDs")) || [],
      filtered = ((await getAppStorage().get("TM_useUserPrompts")) || [])
        .map((item) => {
          toolbox.addItemID(item.id);
          return item;
        })
        .filter((item) => resync || !item.syncedAt);
    result.userPrompts = filtered;
    result.deletedPromptIDs = list;
    number += filtered.length + list.length;
  }
  if (settingsEnabledMap.characters) {
    let list =
        tryParseJson(getLocalStorage().getItem("TM_useDeletedCharacterIDs")) ||
        [],
      filtered = ((await getAppStorage().get("TM_useUserCharacters")) || [])
        .map((item) => {
          toolbox.addItemID(item.id);
          return item;
        })
        .filter((item) => resync || !item.syncedAt);
    result.userCharacters = filtered;
    result.deletedCharacterIDs = list;
    number += filtered.length + list.length;
  }
  if (settingsEnabledMap.plugins) {
    let list =
        tryParseJson(getLocalStorage().getItem("TM_useDeletedPluginIDs")) || [],
      filtered = ((await getAppStorage().get("TM_useInstalledPlugins")) || [])
        .map((item) => {
          toolbox.addItemID(item.uuid);
          return item;
        })
        .filter((item) => resync || !item.syncedAt);
    result.plugins = filtered;
    result.deletedPluginIDs = list;
    number += filtered.length + list.length;
  }
  if (settingsEnabledMap.preferences) {
    let list =
        tryParseJson(getLocalStorage().getItem("TM_useDeletedMemoryIDs")) || [],
      value = (await getAppStorage().get("TM_useUserMemories")) || [],
      filtered = (Array.isArray(value) ? value : [])
        .map((item) => {
          toolbox.addItemID(item.id);
          return item;
        })
        .filter((item) => resync || !item.syncedAt);
    result.userMemories = filtered;
    result.deletedMemoryIDs = list;
    number += filtered.length + list.length;
  }
  for (let item of ((result.userSettings = {}),
  e3.filter((item2) => "apiKeys" !== item2 || !skipAPIKeys)))
    if (settingsEnabledMap[item])
      for (let item2 of Object.keys(userSettings).filter(
        (item3) => userSettings[item3].section === item,
      )) {
        let userSetting = userSettings[item2],
          lastSyncBySection = lastSyncBySections
            ? lastSyncBySections[item]
            : lastSyncAt;
        if (
          !lastSyncBySection ||
          new Date(tryParseJsonResult[item2]) > new Date(lastSyncBySection)
        )
          if (userSetting.localStorageKey)
            result.userSettings[item2] = tryParseJson(
              getLocalStorage().getItem(userSetting.localStorageKey),
            );
          else if (userSetting.indexDBStorageKey)
            result.userSettings[item2] = await getAppStorage().get(
              userSetting.indexDBStorageKey,
            );
          else
            throw Error(`Setting ${item2} does not have storage key defined.`);
      }
  result.changesCount = number;
  if (!(0 !== number || window.__INTEGRITY_CHECKED_FOR_THIS_SESSION)) {
    window.__INTEGRITY_CHECKED_FOR_THIS_SESSION = true;
    result.integrityChecksum = toolbox.getChecksum();
  }
  return result;
};
