import "../ChatUtilities.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateChatAgentReferences = async () => {
  if (getLocalStorage().getItem("TM_MIGRATE_CHAT_REMOVE_AGENT") === "done")
    return;
  const allChatIDs = await chatStorage.getAllChatIDs();
  const updatedChatIDs = [];
  for (const item of allChatIDs) {
    const chatData = await chatStorage.getChatData(item);
    if (
      chatData &&
      chatData.character &&
      Object.keys(chatData.character).length > 3
    ) {
      const character = {
        id: chatData.character.id,
        title: chatData.character.title,
        avatarURL: chatData.character.avatarURL,
      };
      updatedChatIDs.push(chatData.chatID);
      await chatStorage.bulkUpdateChatFields({
        [chatData.chatID]: {
          character,
          syncedAt: null,
        },
      });
    }
  }
  if (updatedChatIDs.length > 0) {
    console.log("Migrate chat character data: ", updatedChatIDs);
  }
  getLocalStorage().setItem("TM_MIGRATE_CHAT_REMOVE_AGENT", "done");
};
