import { tk, tryParseJson } from "../ChatUtilities.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateUserProfileHistory = async () => {
  let text = "TM_MIGRATE_USER_PROFILE_PROVIDER_SETTINGS";
  if (getLocalStorage().getItem(text) === "done") return;
  let { userProfiles, changed } = tk(
    tryParseJson(getLocalStorage().getItem("TM_useUserProfiles")),
  );
  if (changed) {
    getLocalStorage().setItem(
      "TM_useUserProfiles",
      JSON.stringify(userProfiles),
    );
    let tryParseJsonResult =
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
