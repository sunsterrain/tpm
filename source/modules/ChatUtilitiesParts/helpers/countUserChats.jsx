import { chatStorage } from "../../ChatStorage.jsx";
import ExampleChatData from "../../data/ExampleChatData.jsx";
export const countUserChats = async () =>
  (await chatStorage.getAllChatIDs()).filter(
    (chatID) =>
      !ExampleChatData.chats.map((chat) => chat.chatID).includes(chatID),
  ).length;
