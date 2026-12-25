import { tryParseJson } from "../ChatUtilities.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateChatList = async () => {
  const storedChats = tryParseJson(getLocalStorage().getItem("TM_useChatList"));
  if (!storedChats || !Array.isArray(storedChats)) return;
  let count = 0;
  storedChats.forEach((item) => {
    if (item?.documentText) {
      delete item.documentText;
      count++;
    }
    if (item?.systemMessage) {
      delete item.systemMessage;
      count++;
    }
  });
  if (count > 0) {
    console.log("migrateDeleteDocumentTextOutOfChatListLocalStorage:", count);
    getLocalStorage().setItem("TM_useChatList", JSON.stringify(storedChats));
  }
};
