import { tryParseJson } from "../ChatUtilities.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateUserCharacters = async () => {
  let e = tryParseJson(getLocalStorage().getItem("TM_useUserCharacters"));
  if (!e || !Array.isArray(e)) return;
  let t = [...e],
    r = 0;
  t = t.map((e) =>
    "system" === e.type
      ? ((r += 1),
        {
          ...e,
          id: "character-" + uuidv4(),
          type: void 0,
        })
      : e,
  );
  if (r > 0) {
    console.log("Migrated characters", t.length);
    getLocalStorage().setItem("TM_useUserCharacters", JSON.stringify(t));
  }
};
