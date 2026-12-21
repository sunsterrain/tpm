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
  let u = tryParseJson(localStorage.getItem("TM_useStateUpdateHistory")) || {},
    d = {
      updateHistory: u,
      deviceInstanceID: await getAppStorage().get("INSTANCE_ID"),
    },
    l = new Toolbox(),
    c = 0;
  if (settingsEnabledMap.chats) {
    let t = (await chatStorage.getAllChatData())
        .filter((e) => !checkIsExampleChat(e.chatID) && e.messages)
        .map((e) => {
          l.addItemID(e.id || e.chatID);
          return e;
        })
        .filter((t) => resync || !t.syncedAt),
      r = skipChatUploads ? t.length : 0;
    skipChatUploads && (t = []);
    if (skipBigChats) {
      let e = [];
      for (let r of ((d.ignoredChatIDs = []), (d.failedChatIDs = []), t)) {
        let t = r.chatID || r.id;
        try {
          jsonByteLength(r) > 8388608 ? d.ignoredChatIDs.push(t) : e.push(r);
        } catch (error) {
          d.failedChatIDs.push(t);
          console.error("Unable to serialize chat for sync", t, error);
        }
      }
      d.ignoredCount = d.ignoredChatIDs.length;
      t = e;
    }
    let o = tryParseJson(localStorage.getItem("TM_useDeletedChatIDs")) || [];
    d.chats = t;
    d.deletedChatIDs = o;
    let a = (tryParseJson(getLocalStorage().getItem("TM_useFolderList")) || [])
        .map((e) => {
          l.addItemID(e.id);
          return e;
        })
        .filter((e) => e.id !== examplesFolderId)
        .filter((t) => resync || !t.syncedAt),
      i =
        tryParseJson(getLocalStorage().getItem("TM_useDeletedFolderIDs")) || [];
    d.folders = a;
    d.deletedFolderIDs = i;
    c += t.length + r + a.length + o.length + i.length;
  }
  if (settingsEnabledMap.prompts) {
    let t =
        tryParseJson(getLocalStorage().getItem("TM_useDeletedPromptIDs")) || [],
      r = ((await getAppStorage().get("TM_useUserPrompts")) || [])
        .map((e) => {
          l.addItemID(e.id);
          return e;
        })
        .filter((t) => resync || !t.syncedAt);
    d.userPrompts = r;
    d.deletedPromptIDs = t;
    c += r.length + t.length;
  }
  if (settingsEnabledMap.characters) {
    let t =
        tryParseJson(getLocalStorage().getItem("TM_useDeletedCharacterIDs")) ||
        [],
      r = ((await getAppStorage().get("TM_useUserCharacters")) || [])
        .map((e) => {
          l.addItemID(e.id);
          return e;
        })
        .filter((t) => resync || !t.syncedAt);
    d.userCharacters = r;
    d.deletedCharacterIDs = t;
    c += r.length + t.length;
  }
  if (settingsEnabledMap.plugins) {
    let t =
        tryParseJson(getLocalStorage().getItem("TM_useDeletedPluginIDs")) || [],
      r = ((await getAppStorage().get("TM_useInstalledPlugins")) || [])
        .map((e) => {
          l.addItemID(e.uuid);
          return e;
        })
        .filter((t) => resync || !t.syncedAt);
    d.plugins = r;
    d.deletedPluginIDs = t;
    c += r.length + t.length;
  }
  if (settingsEnabledMap.preferences) {
    let t =
        tryParseJson(getLocalStorage().getItem("TM_useDeletedMemoryIDs")) || [],
      r = (await getAppStorage().get("TM_useUserMemories")) || [],
      o = (Array.isArray(r) ? r : [])
        .map((e) => {
          l.addItemID(e.id);
          return e;
        })
        .filter((t) => resync || !t.syncedAt);
    d.userMemories = o;
    d.deletedMemoryIDs = t;
    c += o.length + t.length;
  }
  for (let e of ((d.userSettings = {}),
  e3.filter((e) => "apiKeys" !== e || !skipAPIKeys)))
    if (settingsEnabledMap[e])
      for (let t of Object.keys(userSettings).filter(
        (t) => userSettings[t].section === e,
      )) {
        let n = userSettings[t],
          i = lastSyncBySections ? lastSyncBySections[e] : lastSyncAt;
        if (!i || new Date(u[t]) > new Date(i))
          if (n.localStorageKey)
            d.userSettings[t] = tryParseJson(
              getLocalStorage().getItem(n.localStorageKey),
            );
          else if (n.indexDBStorageKey)
            d.userSettings[t] = await getAppStorage().get(n.indexDBStorageKey);
          else throw Error(`Setting ${t} does not have storage key defined.`);
      }
  d.changesCount = c;
  if (!(0 !== c || window.__INTEGRITY_CHECKED_FOR_THIS_SESSION)) {
    window.__INTEGRITY_CHECKED_FOR_THIS_SESSION = true;
    d.integrityChecksum = l.getChecksum();
  }
  return d;
};
