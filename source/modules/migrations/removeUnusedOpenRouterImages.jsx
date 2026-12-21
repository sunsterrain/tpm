import "../ChatUtilities.jsx";
import { q as ChatStorage_q } from "../ChatStorage.jsx";
import { T as ChatStorage_T } from "../ChatStorage.jsx";
import { Storage_o } from "../Storage.jsx";
export const removeUnusedOpenRouterImages = async () => {
  if ("done" === Storage_o().getItem("TM_MIGRATE_OPENROUTER_UNUSED_IMAGES")) return;
  let e = await ChatStorage_T.getAllChatIDs(),
    t = [];
  for (let r of e) {
    let e = await ChatStorage_T.getChatData(r);
    if (!e) continue;
    let o = ChatStorage_q(e),
      a = false;
    for (let {
      message
    } of o) message.images && (delete message.images, a = true);
    a && (t.push(r), await ChatStorage_T.bulkUpdateChatFields({
      [r]: {
        messages: e.messages,
        syncedAt: null
      }
    }));
  }
  t.length > 0 && console.log("Migrated Openrouter message images for chats:", t), Storage_o().setItem("TM_MIGRATE_OPENROUTER_UNUSED_IMAGES", "done");
};
