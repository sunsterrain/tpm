import { tryParseJson, StorageApi } from "../ChatUtilities.jsx";
export const migrateChatList = async () => {
  let e = tryParseJson((0, StorageApi.o)().getItem("TM_useChatList"));
  if (!e || !Array.isArray(e)) return;
  let t = 0;
  e.forEach(e => {
    e?.documentText && (delete e.documentText, t++), e?.systemMessage && (delete e.systemMessage, t++);
  }), t > 0 && (console.log("migrateDeleteDocumentTextOutOfChatListLocalStorage:", t), (0, StorageApi.o)().setItem("TM_useChatList", JSON.stringify(e)));
};
