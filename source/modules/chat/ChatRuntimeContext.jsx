import { createContext, useContext } from "react";
const ChatRuntimeContext = createContext();
function ChatRuntimeContextProvider({ handleExportChatsResult, children }) {
  return (
    <ChatRuntimeContext.Provider value={handleExportChatsResult}>
      {children}
    </ChatRuntimeContext.Provider>
  );
}
const useChatRuntimeContext = () => useContext(ChatRuntimeContext) || {};
export { useChatRuntimeContext, ChatRuntimeContextProvider };
