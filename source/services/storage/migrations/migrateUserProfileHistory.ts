import { migrateUserProfileAPIKeys } from "../legacyStorage.ts";
import { tryParseJson } from "../../../shared/utils/data.ts";
import { getLocalStorage } from "../Storage.ts";

export const migrateUserProfileHistory = async () => {
  const MIGRATION_KEY = "TM_MIGRATE_USER_PROFILE_PROVIDER_SETTINGS";
  if (getLocalStorage().getItem(MIGRATION_KEY) === "done") return;
  const { userProfiles, changed } = migrateUserProfileAPIKeys(
    tryParseJson(getLocalStorage().getItem("TM_useUserProfiles")),
  );
  if (changed) {
    getLocalStorage().setItem("TM_useUserProfiles", JSON.stringify(userProfiles));
    const parsedJson = tryParseJson(getLocalStorage().getItem("TM_useStateUpdateHistory")) || {};
    getLocalStorage().setItem(
      "TM_useStateUpdateHistory",
      JSON.stringify({
        ...parsedJson,
        userProfiles: new Date().toISOString(),
      }),
    );
  }
  getLocalStorage().setItem(MIGRATION_KEY, "done");
};
