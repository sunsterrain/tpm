import { tryParseJson } from "../../../shared/utils/data.js";
import { chatStorage } from "../ChatStorage.jsx";
import { getLocalStorage } from "../Storage.js";

export const migrateFolderChatIds = async () => {
  const chatsInFolder = tryParseJson(
    getLocalStorage().getItem("TM_useChatsInFolder"),
  );
  if (chatsInFolder && typeof chatsInFolder == "object") {
    try {
      await Promise.all(
        Object.keys(chatsInFolder).map(async (folderID) => {
          if (Array.isArray(chatsInFolder[folderID])) {
            await chatStorage.bulkUpdateChatFields(
              Object.fromEntries(
                chatsInFolder[folderID].map((chatID) => [
                  chatID,
                  (chatInfo) =>
                    chatInfo?.folderID
                      ? {}
                      : {
                          folderID,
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
