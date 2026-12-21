import { tryParseJson } from "../ChatUtilities.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const normalizeUserProfiles = async () => {
  let e = tryParseJson(getLocalStorage().getItem("TM_useUserProfiles"));
  if (e && Array.isArray(e)) return;
  let t = tryParseJson(getLocalStorage().getItem("TM_useUserProfilePicURL")),
    r = tryParseJson(getLocalStorage().getItem("TM_useUserInformation"));
  t || r
    ? getLocalStorage().setItem(
        "TM_useUserProfiles",
        JSON.stringify([
          {
            id: uuidv4(),
            picURL: t,
            information: r,
            isCurrent: true,
          },
        ]),
      )
    : getLocalStorage().setItem("TM_useUserProfiles", JSON.stringify([]));
};
