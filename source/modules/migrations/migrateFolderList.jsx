import { StorageApi, tryParseJson } from "../ChatUtilities.jsx";
export const migrateFolderList = async () => {
  try {
    let e = (0, StorageApi.o)().getItem("TM_useFolderList"),
      t = tryParseJson(e);
    Array.isArray(t) || (console.log("migrateFixFolderList: done"), (0, StorageApi.o)().setItem("TM_useFolderList", JSON.stringify([])));
  } catch (error) {
    console.error(error);
  }
};
