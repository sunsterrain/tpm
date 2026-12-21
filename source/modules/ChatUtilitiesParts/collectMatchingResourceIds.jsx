import { tryParseJson } from "../ChatUtilities.jsx";
import { Storage_o, Storage_T } from "../Storage.jsx";
import { T as ChatStorage_T } from "../ChatStorage.jsx";
export const collectMatchingResourceIds = async e => {
  let t = await ChatStorage_T.getAllChatIDs(),
    r = tryParseJson(Storage_o().getItem("TM_useFolderList")) || [],
    o = (await Storage_T().get("TM_useUserPrompts")) || [],
    a = (await Storage_T().get("TM_useUserCharacters")) || [],
    n = (await Storage_T().get("TM_useInstalledPlugins")) || [],
    i = (await Storage_T().get("TM_useUserMemories")) || [],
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
