import { tryParseJson } from "../../../shared/utils/data.js";
import { v4 as uuidv4 } from "uuid";
import { getLocalStorage } from "../Storage.js";

export const migrateUserCharacters = async () => {
  const storedCharacters = tryParseJson(
    getLocalStorage().getItem("TM_useUserCharacters"),
  );
  if (!storedCharacters || !Array.isArray(storedCharacters)) return;
  let migratedCharacters = [...storedCharacters];
  let migratedCount = 0;
  migratedCharacters = migratedCharacters.map((migratedCharacter) => {
    if (migratedCharacter.type === "system") {
      migratedCount += 1;
      return {
        ...migratedCharacter,
        id: "character-" + uuidv4(),
        type: undefined,
      };
    }
    return migratedCharacter;
  });
  if (migratedCount > 0) {
    console.log("Migrated characters", migratedCharacters.length);
    getLocalStorage().setItem(
      "TM_useUserCharacters",
      JSON.stringify(migratedCharacters),
    );
  }
};
