import { tryParseJson } from "../ChatUtilities.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateChatList = async () => {
  let e = tryParseJson(getLocalStorage().getItem("TM_useChatList"));
  if (!e || !Array.isArray(e)) return;
  let t = 0;
  e.forEach((e) => {
    if (e?.documentText) {
      delete e.documentText;
      t++;
    }
    if (e?.systemMessage) {
      delete e.systemMessage;
      t++;
    }
  });
  if (t > 0) {
    console.log("migrateDeleteDocumentTextOutOfChatListLocalStorage:", t);
    getLocalStorage().setItem("TM_useChatList", JSON.stringify(e));
  }
};
