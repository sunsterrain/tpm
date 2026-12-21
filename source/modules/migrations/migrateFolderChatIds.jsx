import { tryParseJson, StorageApi, ChatStorageSection17 } from "../ChatUtilities.jsx";
export const migrateFolderChatIds = async () => {
  let e = tryParseJson((0, StorageApi.o)().getItem("TM_useChatsInFolder"));
  if (e && "object" == typeof e) try {
    await Promise.all(Object.keys(e).map(async t => {
      Array.isArray(e[t]) && (await ChatStorageSection17.T.bulkUpdateChatFields(Object.fromEntries(e[t].map(e => [e, e => e?.folderID ? {} : {
        folderID: t
      }]))));
    })), (0, StorageApi.o)().removeItem("TM_useChatsInFolder"), console.log("migrated chat folders successfully");
  } catch (error) {
    console.error("migrate chat folders failed");
  }
};
