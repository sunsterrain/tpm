import { tk, tryParseJson } from "../ChatUtilities.jsx";
import { Storage_o } from "../Storage.jsx";
export const migrateUserProfileHistory = async () => {
  let e = "TM_MIGRATE_USER_PROFILE_PROVIDER_SETTINGS";
  if ("done" === Storage_o().getItem(e)) return;
  let {
    userProfiles,
    changed
  } = tk(tryParseJson(Storage_o().getItem("TM_useUserProfiles")));
  if (changed) {
    Storage_o().setItem("TM_useUserProfiles", JSON.stringify(userProfiles));
    let e = tryParseJson(Storage_o().getItem("TM_useStateUpdateHistory")) || {};
    Storage_o().setItem("TM_useStateUpdateHistory", JSON.stringify({
      ...e,
      userProfiles: new Date().toISOString()
    }));
  }
  Storage_o().setItem(e, "done");
};
