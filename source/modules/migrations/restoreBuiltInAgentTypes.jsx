import { tryParseJson } from "../ChatUtilities.jsx";
import { Storage_T, Storage_o } from "../Storage.jsx";
export const restoreBuiltInAgentTypes = async () => {
  let e = await Storage_T().get("TM_useUserCharacters");
  true !== tryParseJson(Storage_o().getItem("TM_MIGRATE_ADDED_BUILTIN_AGENTS_BACK_TO_TYPE_SYSTEM")) && e?.length && (await Storage_T().set("TM_useUserCharacters", e.map(e => e.sourceID && "user" === e.type ? {
    ...e,
    type: "system"
  } : e)), Storage_o().setItem("TM_MIGRATE_ADDED_BUILTIN_AGENTS_BACK_TO_TYPE_SYSTEM", true));
};
