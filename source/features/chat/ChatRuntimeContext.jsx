import { createContext, useContext } from "react";

const ChatRuntimeContext = createContext();
export function ChatRuntimeContextProvider({ licenseContext, children }) {
  return (
    <ChatRuntimeContext.Provider value={licenseContext}>
      {children}
    </ChatRuntimeContext.Provider>
  );
}

export const useChatRuntimeContext = () => useContext(ChatRuntimeContext) || {};
