import { createContext, useContext } from "react";
const ChatRuntimeContext = createContext();
function ChatRuntimeContextProvider({ licenseContext, children }) {
  return (
    <ChatRuntimeContext.Provider value={licenseContext}>
      {children}
    </ChatRuntimeContext.Provider>
  );
}
const useChatRuntimeContext = () => useContext(ChatRuntimeContext) || {};
export { useChatRuntimeContext, ChatRuntimeContextProvider };
