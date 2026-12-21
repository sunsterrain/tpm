import "../ChatUtilities.jsx";
import { listMessageEntries } from "../ChatStorage.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateMessageAnnotations = async () => {
  if ("done" === getLocalStorage().getItem("TM_MIGRATE_MESSAGE_ANNOTATIONS"))
    return;
  let e = await chatStorage.getAllChatIDs(),
    t = [];
  for (let r of e) {
    let e = await chatStorage.getChatData(r);
    if (!e) continue;
    let o = listMessageEntries(e),
      a = false;
    for (let { message } of o)
      if (message.annotations) {
        delete message.annotations;
        a = true;
      }
    if (a) {
      t.push(r);
      await chatStorage.bulkUpdateChatFields({
        [r]: {
          messages: e.messages,
          syncedAt: null,
        },
      });
    }
  }
  t.length > 0 && console.log("Migrated message annotations for chats:", t);
  getLocalStorage().setItem("TM_MIGRATE_MESSAGE_ANNOTATIONS", "done");
};
