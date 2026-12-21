import "../ChatUtilities.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateChatAgentReferences = async () => {
  if ("done" === getLocalStorage().getItem("TM_MIGRATE_CHAT_REMOVE_AGENT"))
    return;
  let items = await chatStorage.getAllChatIDs(),
    items2 = [];
  for (let item of items) {
    let value = await chatStorage.getChatData(item);
    if (value && value.character && Object.keys(value.character).length > 3) {
      let options = {
        id: value.character.id,
        title: value.character.title,
        avatarURL: value.character.avatarURL,
      };
      items2.push(value.chatID);
      await chatStorage.bulkUpdateChatFields({
        [value.chatID]: {
          character: options,
          syncedAt: null,
        },
      });
    }
  }
  items2.length > 0 && console.log("Migrate chat character data: ", items2);
  getLocalStorage().setItem("TM_MIGRATE_CHAT_REMOVE_AGENT", "done");
};
