import { tryParseJson, StorageApi, UuidUtilitiesApi } from "../ChatUtilities.jsx";
export const migrateUserCharacters = async () => {
  let e = tryParseJson((0, StorageApi.o)().getItem("TM_useUserCharacters"));
  if (!e || !Array.isArray(e)) return;
  let t = [...e],
    r = 0;
  t = t.map(e => "system" === e.type ? (r += 1, {
    ...e,
    id: "character-" + (0, UuidUtilitiesApi.f)(),
    type: void 0
  }) : e), r > 0 && (console.log("Migrated characters", t.length), (0, StorageApi.o)().setItem("TM_useUserCharacters", JSON.stringify(t)));
};
