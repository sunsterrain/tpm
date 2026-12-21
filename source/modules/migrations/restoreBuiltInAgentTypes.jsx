import { StorageApi, tryParseJson } from "../ChatUtilities.jsx";
export const restoreBuiltInAgentTypes = async () => {
  let e = await (0, StorageApi.T)().get("TM_useUserCharacters");
  true !== tryParseJson((0, StorageApi.o)().getItem("TM_MIGRATE_ADDED_BUILTIN_AGENTS_BACK_TO_TYPE_SYSTEM")) && e?.length && (await (0, StorageApi.T)().set("TM_useUserCharacters", e.map(e => e.sourceID && "user" === e.type ? {
    ...e,
    type: "system"
  } : e)), (0, StorageApi.o)().setItem("TM_MIGRATE_ADDED_BUILTIN_AGENTS_BACK_TO_TYPE_SYSTEM", true));
};
