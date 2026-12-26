import { tryParseJson } from "../../../shared/utils/data.js";
import { getAppStorage, getLocalStorage } from "../Storage.js";

export const restoreBuiltInAgentTypes = async () => {
  const userCharacters = await getAppStorage().get("TM_useUserCharacters");
  if (
    tryParseJson(
      getLocalStorage().getItem(
        "TM_MIGRATE_ADDED_BUILTIN_AGENTS_BACK_TO_TYPE_SYSTEM",
      ),
    ) !== true &&
    userCharacters?.length
  ) {
    await getAppStorage().set(
      "TM_useUserCharacters",
      userCharacters.map((item) =>
        item.sourceID && item.type === "user"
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
