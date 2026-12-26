import { tryParseJson } from "../../../shared/utils/data.ts";
import { getLocalStorage } from "../Storage.ts";

export const migrateChatList = async () => {
  const storedChats = tryParseJson(getLocalStorage().getItem("TM_useChatList"));
  if (!storedChats || !Array.isArray(storedChats)) return;
  let count = 0;
  storedChats.forEach((storedChat) => {
    if (storedChat?.documentText) {
      delete storedChat.documentText;
      count++;
    }
    if (storedChat?.systemMessage) {
      delete storedChat.systemMessage;
      count++;
    }
  });
  if (count > 0) {
    console.log("migrateDeleteDocumentTextOutOfChatListLocalStorage:", count);
    getLocalStorage().setItem("TM_useChatList", JSON.stringify(storedChats));
  }
};
