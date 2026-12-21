import { tryParseJson } from "../ChatUtilities.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateFolderList = async () => {
  try {
    let e = getLocalStorage().getItem("TM_useFolderList"),
      t = tryParseJson(e);
    if (!Array.isArray(t)) {
      console.log("migrateFixFolderList: done");
      getLocalStorage().setItem("TM_useFolderList", JSON.stringify([]));
    }
  } catch (error) {
    console.error(error);
  }
};
