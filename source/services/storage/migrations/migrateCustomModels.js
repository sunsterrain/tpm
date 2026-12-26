import { tryParseJson } from "../../../shared/utils/data.js";
import { getLocalStorage } from "../Storage.js";

export const migrateCustomModels = async () => {
  const storedCustomModels = tryParseJson(getLocalStorage().getItem("TM_useCustomModels"));
  if (!storedCustomModels || !Array.isArray(storedCustomModels)) return;
  let count = 0;
  const migratedModels = storedCustomModels.map((storedCustomModel) => {
    if (storedCustomModel.id) {
      return storedCustomModel;
    }
    count++;
    return {
      ...storedCustomModel,
      id: crypto.randomUUID(),
    };
  });
  if (count > 0) {
    console.log("migrateFixEmptyCustomModelIDs: affectedCount", count);
    getLocalStorage().setItem("TM_useCustomModels", JSON.stringify(migratedModels));
  }
};
