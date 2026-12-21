import { tryParseJson } from "../ChatUtilities.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateFolderChatIds = async () => {
  let e = tryParseJson(getLocalStorage().getItem("TM_useChatsInFolder"));
  if (e && "object" == typeof e)
    try {
      await Promise.all(
        Object.keys(e).map(async (t) => {
          Array.isArray(e[t]) &&
            (await chatStorage.bulkUpdateChatFields(
              Object.fromEntries(
                e[t].map((e) => [
                  e,
                  (e) =>
                    e?.folderID
                      ? {}
                      : {
                          folderID: t,
                        },
                ]),
              ),
            ));
        }),
      );
      getLocalStorage().removeItem("TM_useChatsInFolder");
      console.log("migrated chat folders successfully");
    } catch (error) {
      console.error("migrate chat folders failed");
    }
};
