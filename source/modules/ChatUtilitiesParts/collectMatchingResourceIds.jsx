import { tryParseJson } from "../ChatUtilities.jsx";
import { getLocalStorage, getAppStorage } from "../Storage.jsx";
import { chatStorage } from "../ChatStorage.jsx";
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
