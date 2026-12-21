import { ChatStorageSection17, tryParseJson, StorageApi } from "../ChatUtilities.jsx";
export const collectMatchingResourceIds = async e => {
  let t = await ChatStorageSection17.T.getAllChatIDs(),
    r = tryParseJson((0, StorageApi.o)().getItem("TM_useFolderList")) || [],
    o = (await (0, StorageApi.T)().get("TM_useUserPrompts")) || [],
    a = (await (0, StorageApi.T)().get("TM_useUserCharacters")) || [],
    n = (await (0, StorageApi.T)().get("TM_useInstalledPlugins")) || [],
    i = (await (0, StorageApi.T)().get("TM_useUserMemories")) || [],
    p = [{
      type: "chat",
      ids: t
    }, {
      type: "folder",
      ids: r.map(e => e.id)
    }, {
      type: "prompt",
      ids: o.map(e => e.id)
    }, {
      type: "character",
      ids: a.map(e => e.id)
    }, {
      type: "plugin",
      ids: n.map(e => e.uuid)
    }, {
      type: "memory",
      ids: (Array.isArray(i) ? i : []).map(e => e.id)
    }],
    s = [];
  for (let {
    type,
    ids
  } of p) for (let o of ids) e.find(e => o.startsWith(e)) && s.push({
    type,
    id: o
  });
  return s;
};
