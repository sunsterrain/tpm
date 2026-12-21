import "../ChatUtilities.jsx";
import { listMessageEntries } from "../ChatStorage.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const removeUnusedOpenRouterImages = async () => {
  if (
    "done" === getLocalStorage().getItem("TM_MIGRATE_OPENROUTER_UNUSED_IMAGES")
  )
    return;
  let e = await chatStorage.getAllChatIDs(),
    t = [];
  for (let r of e) {
    let e = await chatStorage.getChatData(r);
    if (!e) continue;
    let o = listMessageEntries(e),
      a = false;
    for (let { message } of o)
      if (message.images) {
        delete message.images;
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
  t.length > 0 &&
    console.log("Migrated Openrouter message images for chats:", t);
  getLocalStorage().setItem("TM_MIGRATE_OPENROUTER_UNUSED_IMAGES", "done");
};
