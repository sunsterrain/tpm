import { tryParseJson } from "../ChatUtilities.jsx";
import { Storage_o } from "../Storage.jsx";
export const migrateFolderList = async () => {
  try {
    let e = Storage_o().getItem("TM_useFolderList"),
      t = tryParseJson(e);
    Array.isArray(t) || (console.log("migrateFixFolderList: done"), Storage_o().setItem("TM_useFolderList", JSON.stringify([])));
  } catch (error) {
    console.error(error);
  }
};
