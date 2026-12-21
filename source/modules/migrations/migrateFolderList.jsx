import { tryParseJson } from "../ChatUtilities.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateFolderList = async () => {
  try {
    let storedValue = getLocalStorage().getItem("TM_useFolderList"),
      value = tryParseJson(storedValue);
    if (!Array.isArray(value)) {
      console.log("migrateFixFolderList: done");
      getLocalStorage().setItem("TM_useFolderList", JSON.stringify([]));
    }
  } catch (error) {
    console.error(error);
  }
};
