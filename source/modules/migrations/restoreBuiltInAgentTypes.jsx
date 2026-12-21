import { tryParseJson } from "../ChatUtilities.jsx";
import { getAppStorage, getLocalStorage } from "../Storage.jsx";
export const restoreBuiltInAgentTypes = async () => {
  let e = await getAppStorage().get("TM_useUserCharacters");
  if (
    true !==
      tryParseJson(
        getLocalStorage().getItem(
          "TM_MIGRATE_ADDED_BUILTIN_AGENTS_BACK_TO_TYPE_SYSTEM",
        ),
      ) &&
    e?.length
  ) {
    await getAppStorage().set(
      "TM_useUserCharacters",
      e.map((e) =>
        e.sourceID && "user" === e.type
          ? {
              ...e,
              type: "system",
            }
          : e,
      ),
    );
    getLocalStorage().setItem(
      "TM_MIGRATE_ADDED_BUILTIN_AGENTS_BACK_TO_TYPE_SYSTEM",
      true,
    );
  }
};
