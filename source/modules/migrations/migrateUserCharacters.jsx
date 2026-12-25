import { tryParseJson } from "../ChatUtilities.jsx";
import { v4 as uuidv4 } from "uuid";
import { getLocalStorage } from "../Storage.jsx";
export const migrateUserCharacters = async () => {
  const storedCharacters = tryParseJson(
    getLocalStorage().getItem("TM_useUserCharacters"),
  );
  if (!storedCharacters || !Array.isArray(storedCharacters)) return;
  let migratedCharacters = [...storedCharacters];
  let number = 0;
  migratedCharacters = migratedCharacters.map((item) =>
    item.type === "system"
      ? ((number += 1),
        {
          ...item,
          id: "character-" + uuidv4(),
          type: undefined,
        })
      : item,
  );
  if (number > 0) {
    console.log("Migrated characters", migratedCharacters.length);
    getLocalStorage().setItem(
      "TM_useUserCharacters",
      JSON.stringify(migratedCharacters),
    );
  }
};
