import { tryParseJson } from "../../../shared/utils/data.js";
import { v4 as uuidv4 } from "uuid";
import { getLocalStorage } from "../Storage.js";

export const normalizeUserProfiles = async () => {
  const storedUserProfiles = tryParseJson(
    getLocalStorage().getItem("TM_useUserProfiles"),
  );
  if (storedUserProfiles && Array.isArray(storedUserProfiles)) return;
  const tryParseJsonResult = tryParseJson(
    getLocalStorage().getItem("TM_useUserProfilePicURL"),
  );
  const information = tryParseJson(
    getLocalStorage().getItem("TM_useUserInformation"),
  );
  if (tryParseJsonResult || information) {
    getLocalStorage().setItem(
      "TM_useUserProfiles",
      JSON.stringify([
        {
          id: uuidv4(),
          picURL: tryParseJsonResult,
          information,
          isCurrent: true,
        },
      ]),
    );
  } else {
    getLocalStorage().setItem("TM_useUserProfiles", JSON.stringify([]));
  }
};
