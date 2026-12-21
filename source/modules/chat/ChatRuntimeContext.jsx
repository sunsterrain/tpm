import "react/jsx-runtime";
import * as React from "react";
let ChatRuntimeContextApi;
let value2 = (0, React.createContext)();
function ChatRuntimeContextProvider({ value, children }) {
  return <value2.Provider value={value}>{children}</value2.Provider>;
}
const useChatRuntimeContext = () => React.useContext(value2) || {};
ChatRuntimeContextApi = {
  U: ChatRuntimeContextProvider,
  s: useChatRuntimeContext,
};
export { ChatRuntimeContextApi };
export { useChatRuntimeContext, ChatRuntimeContextProvider };
