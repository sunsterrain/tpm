import { tk, tryParseJson } from "../ChatUtilities.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateUserProfileHistory = async () => {
  let e = "TM_MIGRATE_USER_PROFILE_PROVIDER_SETTINGS";
  if ("done" === getLocalStorage().getItem(e)) return;
  let { userProfiles, changed } = tk(
    tryParseJson(getLocalStorage().getItem("TM_useUserProfiles")),
  );
  if (changed) {
    getLocalStorage().setItem(
      "TM_useUserProfiles",
      JSON.stringify(userProfiles),
    );
    let e =
      tryParseJson(getLocalStorage().getItem("TM_useStateUpdateHistory")) || {};
    getLocalStorage().setItem(
      "TM_useStateUpdateHistory",
      JSON.stringify({
        ...e,
        userProfiles: new Date().toISOString(),
      }),
    );
  }
  getLocalStorage().setItem(e, "done");
};
