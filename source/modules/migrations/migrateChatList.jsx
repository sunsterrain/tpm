import { tryParseJson } from "../ChatUtilities.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateChatList = async () => {
  const value = tryParseJson(getLocalStorage().getItem("TM_useChatList"));
  if (!value || !Array.isArray(value)) return;
  let count = 0;
  value.forEach((item) => {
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
    getLocalStorage().setItem("TM_useChatList", JSON.stringify(value));
  }
};
