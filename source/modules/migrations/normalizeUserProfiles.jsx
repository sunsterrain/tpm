import { tryParseJson } from "../ChatUtilities.jsx";
import { UuidUtilities_f2 } from "../state/UuidUtilities.jsx";
import { Storage_o } from "../Storage.jsx";
export const normalizeUserProfiles = async () => {
  let e = tryParseJson(Storage_o().getItem("TM_useUserProfiles"));
  if (e && Array.isArray(e)) return;
  let t = tryParseJson(Storage_o().getItem("TM_useUserProfilePicURL")),
    r = tryParseJson(Storage_o().getItem("TM_useUserInformation"));
  t || r ? Storage_o().setItem("TM_useUserProfiles", JSON.stringify([{
    id: UuidUtilities_f2(),
    picURL: t,
    information: r,
    isCurrent: true
  }])) : Storage_o().setItem("TM_useUserProfiles", JSON.stringify([]));
};
