import { tryParseJson } from "../ChatUtilities.jsx";
import { Storage_o } from "../Storage.jsx";
export const migrateCustomModels = async () => {
  let e = tryParseJson(Storage_o().getItem("TM_useCustomModels"));
  if (!e || !Array.isArray(e)) return;
  let t = 0,
    r = e.map(e => e.id ? e : (t++, {
      ...e,
      id: crypto.randomUUID()
    }));
  t > 0 && (console.log("migrateFixEmptyCustomModelIDs: affectedCount", t), Storage_o().setItem("TM_useCustomModels", JSON.stringify(r)));
};
