import { tryParseJson } from "../ChatUtilities.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateFolderChatIds = async () => {
  const chatsInFolder = tryParseJson(
    getLocalStorage().getItem("TM_useChatsInFolder"),
  );
  if (chatsInFolder && typeof chatsInFolder == "object") {
    try {
      await Promise.all(
        Object.keys(chatsInFolder).map(async (item) => {
          if (Array.isArray(chatsInFolder[item])) {
            await chatStorage.bulkUpdateChatFields(
              Object.fromEntries(
                chatsInFolder[item].map((chatID) => [
                  chatID,
                  (chatInfo) =>
                    chatInfo?.folderID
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
