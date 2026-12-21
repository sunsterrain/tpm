import { StorageApi, ChatStorageSection17 } from "../ChatUtilities.jsx";
export const migrateChatAgentReferences = async () => {
  if ("done" === (0, StorageApi.o)().getItem("TM_MIGRATE_CHAT_REMOVE_AGENT")) return;
  let e = await ChatStorageSection17.T.getAllChatIDs(),
    t = [];
  for (let r of e) {
    let e = await ChatStorageSection17.T.getChatData(r);
    if (e && e.character && Object.keys(e.character).length > 3) {
      let r = {
        id: e.character.id,
        title: e.character.title,
        avatarURL: e.character.avatarURL
      };
      t.push(e.chatID), await ChatStorageSection17.T.bulkUpdateChatFields({
        [e.chatID]: {
          character: r,
          syncedAt: null
        }
      });
    }
  }
  t.length > 0 && console.log("Migrate chat character data: ", t), (0, StorageApi.o)().setItem("TM_MIGRATE_CHAT_REMOVE_AGENT", "done");
};
