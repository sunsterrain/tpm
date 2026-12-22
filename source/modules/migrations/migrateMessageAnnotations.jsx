import "../ChatUtilities.jsx";
import { listMessageEntries } from "../ChatStorage.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateMessageAnnotations = async () => {
  if (getLocalStorage().getItem("TM_MIGRATE_MESSAGE_ANNOTATIONS") === "done")
    return;
  const items = await chatStorage.getAllChatIDs();
  const items2 = [];
  for (const item of items) {
    const chatData = await chatStorage.getChatData(item);
    if (!chatData) continue;
    const items3 = listMessageEntries(chatData);
    let flag = false;
    for (const { message } of items3) {
      if (message.annotations) {
        delete message.annotations;
        flag = true;
      }
    }
    if (flag) {
      items2.push(item);
      await chatStorage.bulkUpdateChatFields({
        [item]: {
          messages: chatData.messages,
          syncedAt: null,
        },
      });
    }
  }
  if (items2.length > 0) {
    console.log("Migrated message annotations for chats:", items2);
  }
  getLocalStorage().setItem("TM_MIGRATE_MESSAGE_ANNOTATIONS", "done");
};
