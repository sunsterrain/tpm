import { tryParseJson } from "../ChatUtilities.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateFolderChatIds = async () => {
  const object = tryParseJson(getLocalStorage().getItem("TM_useChatsInFolder"));
  if (object && typeof object == "object") {
    try {
      await Promise.all(
        Object.keys(object).map(async (item) => {
          if (Array.isArray(object[item])) {
            await chatStorage.bulkUpdateChatFields(
              Object.fromEntries(
                object[item].map((item2) => [
                  item2,
                  (value) =>
                    value?.folderID
                      ? {}
                      : {
                          folderID: item,
                        },
                ]),
              ),
            );
          }
        }),
      );
      getLocalStorage().removeItem("TM_useChatsInFolder");
      console.log("migrated chat folders successfully");
    } catch (error) {
      console.error("migrate chat folders failed");
    }
  }
};
