import { chatStorage } from "../../ChatStorage.jsx";
import ExampleChatData from "../../data/ExampleChatData.jsx";
export let countUserChats = async () =>
  (await chatStorage.getAllChatIDs()).filter(
    (item) => !ExampleChatData.chats.map((chat) => chat.chatID).includes(item),
  ).length;
