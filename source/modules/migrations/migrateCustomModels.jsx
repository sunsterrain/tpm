import { tryParseJson, StorageApi } from "../ChatUtilities.jsx";
export const migrateCustomModels = async () => {
  let e = tryParseJson((0, StorageApi.o)().getItem("TM_useCustomModels"));
  if (!e || !Array.isArray(e)) return;
  let t = 0,
    r = e.map(e => e.id ? e : (t++, {
      ...e,
      id: crypto.randomUUID()
    }));
  t > 0 && (console.log("migrateFixEmptyCustomModelIDs: affectedCount", t), (0, StorageApi.o)().setItem("TM_useCustomModels", JSON.stringify(r)));
};
