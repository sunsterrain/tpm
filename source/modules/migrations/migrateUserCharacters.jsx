import { tryParseJson } from "../ChatUtilities.jsx";
import { UuidUtilities_f2 } from "../state/UuidUtilities.jsx";
import { Storage_o } from "../Storage.jsx";
export const migrateUserCharacters = async () => {
  let e = tryParseJson(Storage_o().getItem("TM_useUserCharacters"));
  if (!e || !Array.isArray(e)) return;
  let t = [...e],
    r = 0;
  t = t.map(e => "system" === e.type ? (r += 1, {
    ...e,
    id: "character-" + UuidUtilities_f2(),
    type: void 0
  }) : e), r > 0 && (console.log("Migrated characters", t.length), Storage_o().setItem("TM_useUserCharacters", JSON.stringify(t)));
};
