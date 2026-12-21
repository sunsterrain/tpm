import { StorageApi, tk, tryParseJson } from "../ChatUtilities.jsx";
export const migrateUserProfileHistory = async () => {
  let e = "TM_MIGRATE_USER_PROFILE_PROVIDER_SETTINGS";
  if ("done" === (0, StorageApi.o)().getItem(e)) return;
  let {
    userProfiles,
    changed
  } = tk(tryParseJson((0, StorageApi.o)().getItem("TM_useUserProfiles")));
  if (changed) {
    (0, StorageApi.o)().setItem("TM_useUserProfiles", JSON.stringify(userProfiles));
    let e = tryParseJson((0, StorageApi.o)().getItem("TM_useStateUpdateHistory")) || {};
    (0, StorageApi.o)().setItem("TM_useStateUpdateHistory", JSON.stringify({
      ...e,
      userProfiles: new Date().toISOString()
    }));
  }
  (0, StorageApi.o)().setItem(e, "done");
};
