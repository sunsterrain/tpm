import "../ChatUtilities.jsx";
import { listMessageEntries } from "../ChatStorage.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateMessageAnnotations = async () => {
  if (getLocalStorage().getItem("TM_MIGRATE_MESSAGE_ANNOTATIONS") === "done")
    return;
  const allChatIDs = await chatStorage.getAllChatIDs();
  const updatedChatIDs = [];
  for (const item of allChatIDs) {
    const chatData = await chatStorage.getChatData(item);
    if (!chatData) continue;
    const messageEntries = listMessageEntries(chatData);
    let hasChanged = false;
    for (const { message } of messageEntries) {
      if (message.annotations) {
        delete message.annotations;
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
    console.log("Migrated message annotations for chats:", updatedChatIDs);
  }
  getLocalStorage().setItem("TM_MIGRATE_MESSAGE_ANNOTATIONS", "done");
};
