import { tryParseJson } from "../ChatUtilities.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateCustomModels = async () => {
  let value = tryParseJson(getLocalStorage().getItem("TM_useCustomModels"));
  if (!value || !Array.isArray(value)) return;
  let count = 0,
    mapped = value.map((item) =>
      item.id
        ? item
        : (count++,
          {
            ...item,
            id: crypto.randomUUID(),
          }),
    );
  if (count > 0) {
    console.log("migrateFixEmptyCustomModelIDs: affectedCount", count);
    getLocalStorage().setItem("TM_useCustomModels", JSON.stringify(mapped));
  }
};
