import "../ChatUtilities.jsx";
import { listMessageEntries } from "../ChatStorage.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const removeUnusedOpenRouterImages = async () => {
  if (
    getLocalStorage().getItem("TM_MIGRATE_OPENROUTER_UNUSED_IMAGES") === "done"
  )
    return;
  const allChatIDs = await chatStorage.getAllChatIDs();
  const updatedChatIDs = [];
  for (const item of allChatIDs) {
    const chatData = await chatStorage.getChatData(item);
    if (!chatData) continue;
    const messageEntries = listMessageEntries(chatData);
    let hasChanged = false;
    for (const { message } of messageEntries) {
      if (message.images) {
        delete message.images;
        hasChanged = true;
      }
    }
    if (hasChanged) {
      updatedChatIDs.push(item);
      await chatStorage.bulkUpdateChatFields({
        [item]: {
          messages: chatData.messages,
          syncedAt: null,
        },
      });
    }
  }
  if (updatedChatIDs.length > 0) {
    console.log(
      "Migrated Openrouter message images for chats:",
      updatedChatIDs,
    );
  }
  getLocalStorage().setItem("TM_MIGRATE_OPENROUTER_UNUSED_IMAGES", "done");
};
