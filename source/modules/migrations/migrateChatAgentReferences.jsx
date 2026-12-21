import "../ChatUtilities.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateChatAgentReferences = async () => {
  if ("done" === getLocalStorage().getItem("TM_MIGRATE_CHAT_REMOVE_AGENT"))
    return;
  let e = await chatStorage.getAllChatIDs(),
    t = [];
  for (let r of e) {
    let e = await chatStorage.getChatData(r);
    if (e && e.character && Object.keys(e.character).length > 3) {
      let r = {
        id: e.character.id,
        title: e.character.title,
        avatarURL: e.character.avatarURL,
      };
      t.push(e.chatID);
      await chatStorage.bulkUpdateChatFields({
        [e.chatID]: {
          character: r,
          syncedAt: null,
        },
      });
    }
  }
  t.length > 0 && console.log("Migrate chat character data: ", t);
  getLocalStorage().setItem("TM_MIGRATE_CHAT_REMOVE_AGENT", "done");
};
