import "../ChatUtilities.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateChatAgentReferences = async () => {
  if (getLocalStorage().getItem("TM_MIGRATE_CHAT_REMOVE_AGENT") === "done")
    return;
  const items = await chatStorage.getAllChatIDs();
  const items2 = [];
  for (const item of items) {
    const chatData = await chatStorage.getChatData(item);
    if (
      chatData &&
      chatData.character &&
      Object.keys(chatData.character).length > 3
    ) {
      const options = {
        id: chatData.character.id,
        title: chatData.character.title,
        avatarURL: chatData.character.avatarURL,
      };
      items2.push(chatData.chatID);
      await chatStorage.bulkUpdateChatFields({
        [chatData.chatID]: {
          character: options,
          syncedAt: null,
        },
      });
    }
  }
  if (items2.length > 0) {
    console.log("Migrate chat character data: ", items2);
  }
  getLocalStorage().setItem("TM_MIGRATE_CHAT_REMOVE_AGENT", "done");
};
