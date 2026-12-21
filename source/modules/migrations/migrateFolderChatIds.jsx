import { tryParseJson } from "../ChatUtilities.jsx";
import { T as ChatStorage_T } from "../ChatStorage.jsx";
import { Storage_o } from "../Storage.jsx";
export const migrateFolderChatIds = async () => {
  let e = tryParseJson(Storage_o().getItem("TM_useChatsInFolder"));
  if (e && "object" == typeof e) try {
    await Promise.all(Object.keys(e).map(async t => {
      Array.isArray(e[t]) && (await ChatStorage_T.bulkUpdateChatFields(Object.fromEntries(e[t].map(e => [e, e => e?.folderID ? {} : {
        folderID: t
      }]))));
    })), Storage_o().removeItem("TM_useChatsInFolder"), console.log("migrated chat folders successfully");
  } catch (error) {
    console.error("migrate chat folders failed");
  }
};
