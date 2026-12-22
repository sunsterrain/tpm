import "../ChatUtilities.jsx";
import { listMessageEntries } from "../ChatStorage.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateMessageAnnotations = async () => {
  if (getLocalStorage().getItem("TM_MIGRATE_MESSAGE_ANNOTATIONS") === "done")
    return;
  let items = await chatStorage.getAllChatIDs(),
    items2 = [];
  for (let item of items) {
    let value = await chatStorage.getChatData(item);
    if (!value) continue;
    let items3 = listMessageEntries(value),
      flag = false;
    for (let { message } of items3)
      if (message.annotations) {
        delete message.annotations;
        flag = true;
      }
    if (flag) {
      items2.push(item);
      await chatStorage.bulkUpdateChatFields({
        [item]: {
          messages: value.messages,
          syncedAt: null,
        },
      });
    }
  }
  items2.length > 0 &&
    console.log("Migrated message annotations for chats:", items2);
  getLocalStorage().setItem("TM_MIGRATE_MESSAGE_ANNOTATIONS", "done");
};
