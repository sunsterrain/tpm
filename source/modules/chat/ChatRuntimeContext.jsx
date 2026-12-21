import "react/jsx-runtime";
import * as React from "react";
let ChatRuntimeContextApi;
let s = (0, React.createContext)();
function ChatRuntimeContext_U({
  value,
  children
}) {
  return <s.Provider value={value}>{children}</s.Provider>;
}
const ChatRuntimeContext_s = () => React.useContext(s) || {};
ChatRuntimeContextApi = {
  U: ChatRuntimeContext_U,
  s: ChatRuntimeContext_s
};
export { ChatRuntimeContextApi };
export { ChatRuntimeContext_s, ChatRuntimeContext_U };
