import "react/jsx-runtime";
import * as React from "react";
let ChatRuntimeContextApi;
let s = (0, React.createContext)();
function ChatRuntimeContextProvider({ value, children }) {
  return <s.Provider value={value}>{children}</s.Provider>;
}
const useChatRuntimeContext = () => React.useContext(s) || {};
ChatRuntimeContextApi = {
  U: ChatRuntimeContextProvider,
  s: useChatRuntimeContext,
};
export { ChatRuntimeContextApi };
export { useChatRuntimeContext, ChatRuntimeContextProvider };
