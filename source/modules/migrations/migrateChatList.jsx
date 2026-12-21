import { tryParseJson } from "../ChatUtilities.jsx";
import { Storage_o } from "../Storage.jsx";
export const migrateChatList = async () => {
  let e = tryParseJson(Storage_o().getItem("TM_useChatList"));
  if (!e || !Array.isArray(e)) return;
  let t = 0;
  e.forEach(e => {
    e?.documentText && (delete e.documentText, t++), e?.systemMessage && (delete e.systemMessage, t++);
  }), t > 0 && (console.log("migrateDeleteDocumentTextOutOfChatListLocalStorage:", t), Storage_o().setItem("TM_useChatList", JSON.stringify(e)));
};
