import { StorageApi, ChatStorageSection17, ChatStorageSection6 } from "../ChatUtilities.jsx";
export const readMIGRATEOPENROUTERUNUSEDIMAGES = async () => {
  if ("done" === (0, StorageApi.o)().getItem("TM_MIGRATE_OPENROUTER_UNUSED_IMAGES")) return;
  let e = await ChatStorageSection17.T.getAllChatIDs(),
    t = [];
  for (let r of e) {
    let e = await ChatStorageSection17.T.getChatData(r);
    if (!e) continue;
    let o = (0, ChatStorageSection6.q)(e),
      a = false;
    for (let {
      message
    } of o) message.images && (delete message.images, a = true);
    a && (t.push(r), await ChatStorageSection17.T.bulkUpdateChatFields({
      [r]: {
        messages: e.messages,
        syncedAt: null
      }
    }));
  }
  t.length > 0 && console.log("Migrated Openrouter message images for chats:", t), (0, StorageApi.o)().setItem("TM_MIGRATE_OPENROUTER_UNUSED_IMAGES", "done");
};
