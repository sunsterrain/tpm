import { tryParseJson } from "../ChatUtilities.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateUserCharacters = async () => {
  let value = tryParseJson(getLocalStorage().getItem("TM_useUserCharacters"));
  if (!value || !Array.isArray(value)) return;
  let value2 = [...value],
    number = 0;
  value2 = value2.map((item) =>
    "system" === item.type
      ? ((number += 1),
        {
          ...item,
          id: "character-" + uuidv4(),
          type: void 0,
        })
      : item,
  );
  if (number > 0) {
    console.log("Migrated characters", value2.length);
    getLocalStorage().setItem("TM_useUserCharacters", JSON.stringify(value2));
  }
};
