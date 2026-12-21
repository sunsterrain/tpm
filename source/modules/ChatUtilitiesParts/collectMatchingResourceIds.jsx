import { tryParseJson } from "../ChatUtilities.jsx";
import { getLocalStorage, getAppStorage } from "../Storage.jsx";
import { chatStorage } from "../ChatStorage.jsx";
export const collectMatchingResourceIds = async (e) => {
  let t = await chatStorage.getAllChatIDs(),
    r = tryParseJson(getLocalStorage().getItem("TM_useFolderList")) || [],
    o = (await getAppStorage().get("TM_useUserPrompts")) || [],
    a = (await getAppStorage().get("TM_useUserCharacters")) || [],
    n = (await getAppStorage().get("TM_useInstalledPlugins")) || [],
    i = (await getAppStorage().get("TM_useUserMemories")) || [],
    p = [
      {
        type: "chat",
        ids: t,
      },
      {
        type: "folder",
        ids: r.map((e) => e.id),
      },
      {
        type: "prompt",
        ids: o.map((e) => e.id),
      },
      {
        type: "character",
        ids: a.map((e) => e.id),
      },
      {
        type: "plugin",
        ids: n.map((e) => e.uuid),
      },
      {
        type: "memory",
        ids: (Array.isArray(i) ? i : []).map((e) => e.id),
      },
    ],
    s = [];
  for (let { type, ids } of p)
    for (let o of ids)
      e.find((e) => o.startsWith(e)) &&
        s.push({
          type,
          id: o,
        });
  return s;
};
