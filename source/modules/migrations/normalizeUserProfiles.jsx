import { tryParseJson } from "../ChatUtilities.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const normalizeUserProfiles = async () => {
  let value = tryParseJson(getLocalStorage().getItem("TM_useUserProfiles"));
  if (value && Array.isArray(value)) return;
  let tryParseJsonResult = tryParseJson(
      getLocalStorage().getItem("TM_useUserProfilePicURL"),
    ),
    tryParseJsonResult2 = tryParseJson(
      getLocalStorage().getItem("TM_useUserInformation"),
    );
  tryParseJsonResult || tryParseJsonResult2
    ? getLocalStorage().setItem(
        "TM_useUserProfiles",
        JSON.stringify([
          {
            id: uuidv4(),
            picURL: tryParseJsonResult,
            information: tryParseJsonResult2,
            isCurrent: true,
          },
        ]),
      )
    : getLocalStorage().setItem("TM_useUserProfiles", JSON.stringify([]));
};
