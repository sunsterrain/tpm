import { tryParseJson } from "../ChatUtilities.jsx";
import { getAppStorage, getLocalStorage } from "../Storage.jsx";
export const restoreBuiltInAgentTypes = async () => {
  let items = await getAppStorage().get("TM_useUserCharacters");
  if (
    true !==
      tryParseJson(
        getLocalStorage().getItem(
          "TM_MIGRATE_ADDED_BUILTIN_AGENTS_BACK_TO_TYPE_SYSTEM",
        ),
      ) &&
    items?.length
  ) {
    await getAppStorage().set(
      "TM_useUserCharacters",
      items.map((item) =>
        item.sourceID && "user" === item.type
          ? {
              ...item,
              type: "system",
            }
          : item,
      ),
    );
    getLocalStorage().setItem(
      "TM_MIGRATE_ADDED_BUILTIN_AGENTS_BACK_TO_TYPE_SYSTEM",
      true,
    );
  }
};
