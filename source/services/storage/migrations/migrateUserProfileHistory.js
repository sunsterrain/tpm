import { migrateUserProfileAPIKeys } from "../legacyStorage.js";
import { tryParseJson } from "../../../shared/utils/data.js";
import { getLocalStorage } from "../Storage.js";

export const migrateUserProfileHistory = async () => {
  const text = "TM_MIGRATE_USER_PROFILE_PROVIDER_SETTINGS";
  if (getLocalStorage().getItem(text) === "done") return;
  const { userProfiles, changed } = migrateUserProfileAPIKeys(
    tryParseJson(getLocalStorage().getItem("TM_useUserProfiles")),
  );
  if (changed) {
    getLocalStorage().setItem(
      "TM_useUserProfiles",
      JSON.stringify(userProfiles),
    );
    const tryParseJsonResult =
      tryParseJson(getLocalStorage().getItem("TM_useStateUpdateHistory")) || {};
    getLocalStorage().setItem(
      "TM_useStateUpdateHistory",
      JSON.stringify({
        ...tryParseJsonResult,
        userProfiles: new Date().toISOString(),
      }),
    );
  }
  getLocalStorage().setItem(text, "done");
};
