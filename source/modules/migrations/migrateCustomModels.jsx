import { tryParseJson } from "../ChatUtilities.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateCustomModels = async () => {
  let e = tryParseJson(getLocalStorage().getItem("TM_useCustomModels"));
  if (!e || !Array.isArray(e)) return;
  let t = 0,
    r = e.map((e) =>
      e.id
        ? e
        : (t++,
          {
            ...e,
            id: crypto.randomUUID(),
          }),
    );
  if (t > 0) {
    console.log("migrateFixEmptyCustomModelIDs: affectedCount", t);
    getLocalStorage().setItem("TM_useCustomModels", JSON.stringify(r));
  }
};
