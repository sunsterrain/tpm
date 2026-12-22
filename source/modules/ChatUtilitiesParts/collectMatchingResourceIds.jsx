import { tryParseJson } from "../ChatUtilities.jsx";
import { getLocalStorage, getAppStorage } from "../Storage.jsx";
import { chatStorage } from "../ChatStorage.jsx";
export const collectMatchingResourceIds = async (items) => {
  const allChatIDs = await chatStorage.getAllChatIDs();
  const items2 =
    tryParseJson(getLocalStorage().getItem("TM_useFolderList")) || [];
  const useUserPrompts = (await getAppStorage().get("TM_useUserPrompts")) || [];
  const useUserCharacters =
    (await getAppStorage().get("TM_useUserCharacters")) || [];
  const useInstalledPlugins =
    (await getAppStorage().get("TM_useInstalledPlugins")) || [];
  const useUserMemories =
    (await getAppStorage().get("TM_useUserMemories")) || [];
  const items6 = [
    {
      type: "chat",
      ids: allChatIDs,
    },
    {
      type: "folder",
      ids: items2.map((item) => item.id),
    },
    {
      type: "prompt",
      ids: useUserPrompts.map((useUserPrompt) => useUserPrompt.id),
    },
    {
      type: "character",
      ids: useUserCharacters.map((useUserCharacter) => useUserCharacter.id),
    },
    {
      type: "plugin",
      ids: useInstalledPlugins.map(
        (useInstalledPlugin) => useInstalledPlugin.uuid,
      ),
    },
    {
      type: "memory",
      ids: (Array.isArray(useUserMemories) ? useUserMemories : []).map(
        (useUserMemory) => useUserMemory.id,
      ),
    },
  ];
  const matchingResourceIds = [];
  for (const { type, ids } of items6) {
    for (const id of ids) {
      if (items.find((item2) => id.startsWith(item2))) {
        matchingResourceIds.push({
          type,
          id,
        });
      }
    }
  }
  return matchingResourceIds;
};
