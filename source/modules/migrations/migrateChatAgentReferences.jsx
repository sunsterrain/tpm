import "../ChatUtilities.jsx";
import { T as ChatStorage_T } from "../ChatStorage.jsx";
import { Storage_o } from "../Storage.jsx";
export const migrateChatAgentReferences = async () => {
  if ("done" === Storage_o().getItem("TM_MIGRATE_CHAT_REMOVE_AGENT")) return;
  let e = await ChatStorage_T.getAllChatIDs(),
    t = [];
  for (let r of e) {
    let e = await ChatStorage_T.getChatData(r);
    if (e && e.character && Object.keys(e.character).length > 3) {
      let r = {
        id: e.character.id,
        title: e.character.title,
        avatarURL: e.character.avatarURL
      };
      t.push(e.chatID), await ChatStorage_T.bulkUpdateChatFields({
        [e.chatID]: {
          character: r,
          syncedAt: null
        }
      });
    }
  }
  t.length > 0 && console.log("Migrate chat character data: ", t), Storage_o().setItem("TM_MIGRATE_CHAT_REMOVE_AGENT", "done");
};
