import { tryParseJson } from "../ChatUtilities.jsx";
import { v4 as uuidv4 } from "uuid";
import { getLocalStorage } from "../Storage.jsx";
export const normalizeUserProfiles = async () => {
  const storedUserProfiles = tryParseJson(
    getLocalStorage().getItem("TM_useUserProfiles"),
  );
  if (storedUserProfiles && Array.isArray(storedUserProfiles)) return;
  const tryParseJsonResult = tryParseJson(
    getLocalStorage().getItem("TM_useUserProfilePicURL"),
  );
  const tryParseJsonResult2 = tryParseJson(
    getLocalStorage().getItem("TM_useUserInformation"),
  );
  if (tryParseJsonResult || tryParseJsonResult2) {
    getLocalStorage().setItem(
      "TM_useUserProfiles",
      JSON.stringify([
        {
          id: uuidv4(),
          picURL: tryParseJsonResult,
          information: tryParseJsonResult2,
          isCurrent: true,
        },
      ]),
    );
  } else {
    getLocalStorage().setItem("TM_useUserProfiles", JSON.stringify([]));
  }
};
