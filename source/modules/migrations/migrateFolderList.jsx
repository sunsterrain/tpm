import { tryParseJson } from "../ChatUtilities.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateFolderList = async () => {
  try {
    const storedValue = getLocalStorage().getItem("TM_useFolderList");
    const storedFolders = tryParseJson(storedValue);
    if (!Array.isArray(storedFolders)) {
      console.log("migrateFixFolderList: done");
      getLocalStorage().setItem("TM_useFolderList", JSON.stringify([]));
    }
  } catch (error) {
    console.error(error);
  }
};
