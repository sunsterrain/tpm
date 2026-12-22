import "../ChatUtilities.jsx";
import { listMessageEntries } from "../ChatStorage.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const removeUnusedOpenRouterImages = async () => {
  if (
    getLocalStorage().getItem("TM_MIGRATE_OPENROUTER_UNUSED_IMAGES") === "done"
  )
    return;
  const items = await chatStorage.getAllChatIDs();
  const items2 = [];
  for (const item of items) {
    const chatData = await chatStorage.getChatData(item);
    if (!chatData) continue;
    const items3 = listMessageEntries(chatData);
    let flag = false;
    for (const { message } of items3) {
      if (message.images) {
        delete message.images;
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
    console.log("Migrated Openrouter message images for chats:", items2);
  }
  getLocalStorage().setItem("TM_MIGRATE_OPENROUTER_UNUSED_IMAGES", "done");
};
