import { tryParseJson } from "../ChatUtilities.jsx";
import { getLocalStorage, getAppStorage } from "../Storage.jsx";
import { chatStorage } from "../ChatStorage.jsx";
export const collectMatchingResourceIds = async (items) => {
  let value = await chatStorage.getAllChatIDs(),
    items2 = tryParseJson(getLocalStorage().getItem("TM_useFolderList")) || [],
    items3 = (await getAppStorage().get("TM_useUserPrompts")) || [],
    items4 = (await getAppStorage().get("TM_useUserCharacters")) || [],
    items5 = (await getAppStorage().get("TM_useInstalledPlugins")) || [],
    value2 = (await getAppStorage().get("TM_useUserMemories")) || [],
    items6 = [
      {
        type: "chat",
        ids: value,
      },
      {
        type: "folder",
        ids: items2.map((item) => item.id),
      },
      {
        type: "prompt",
        ids: items3.map((item) => item.id),
      },
      {
        type: "character",
        ids: items4.map((item) => item.id),
      },
      {
        type: "plugin",
        ids: items5.map((item) => item.uuid),
      },
      {
        type: "memory",
        ids: (Array.isArray(value2) ? value2 : []).map((item) => item.id),
      },
    ],
    items7 = [];
  for (let { type, ids } of items6)
    for (let item of ids)
      items.find((item2) => item.startsWith(item2)) &&
        items7.push({
          type,
          id: item,
        });
  return items7;
};
